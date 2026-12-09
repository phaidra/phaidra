<template>
  <v-container fluid>
    <h1 class="text-h4 font-weight-light mb-6">{{ $t('Bulk access rights editor') }}</h1>

    <template v-if="phase === 'configure'">
      <v-alert type="info" variant="tonal" class="mb-6">
        {{ $t('Bulk access rights changes only affect exact rules. Add the same rule type to both forms to replace an old rule with a new rule.') }}
      </v-alert>
      <p-m-rights :rights="removeRights" :title="$t('Access restrictions to remove')"
        v-bind="rightsEditorOptions" @input-rights="removeRights = $event" />
      <p-m-rights :rights="addRights" :title="$t('Access restrictions to add')" class="mt-6"
        v-bind="rightsEditorOptions" @input-rights="addRights = $event" />
      <v-alert v-if="configurationError" type="error" variant="tonal" class="my-4">{{ configurationError }}</v-alert>
      <div class="d-flex justify-end ga-2 my-6">
        <v-btn variant="outlined" @click="closeEditor">{{ $t('Close editor') }}</v-btn>
        <v-btn color="primary" @click="prepareQueue">{{ $t('Continue') }}</v-btn>
      </div>
    </template>

    <template v-else>
      <v-alert v-if="filteredCount" type="info" variant="tonal" class="mb-4">
        {{ $t('{count} selected objects were excluded because they are not owned by you or cannot have access restrictions.', { count: filteredCount }) }}
      </v-alert>
      <v-progress-linear :model-value="progress" height="20" color="primary" class="mb-6">
        <strong>{{ completedCount }} / {{ items.length }}</strong>
      </v-progress-linear>
      <v-list border>
        <v-list-item v-for="item in items" :key="item.pid" :title="item.pid" :subtitle="item.title">
          <template #append>
            <v-alert v-if="item.status !== 'pending'" :type="statusType(item.status)" density="compact" variant="tonal">
              {{ item.message || $t(statusLabel(item.status)) }}
            </v-alert>
            <v-progress-circular v-else-if="currentPid === item.pid" indeterminate size="24" />
          </template>
        </v-list-item>
      </v-list>
      <div class="d-flex justify-end ga-2 my-6">
        <v-btn variant="outlined" :disabled="running" @click="closeEditor">{{ $t('Close editor') }}</v-btn>
        <v-btn v-if="running" color="warning" @click="stop">{{ $t('Stop') }}</v-btn>
        <v-btn v-else-if="hasPending" color="primary" @click="start">{{ $t(hasStarted ? 'Continue' : 'Start') }}</v-btn>
      </div>
    </template>
  </v-container>
</template>

<script>
import PMRights from './PMRights.vue'
import { applyBulkRightsChanges } from '../../utils/bulkRights.js'
import { BULK_RIGHTS_STORAGE_KEY, clearBulkJob, createBulkJobItems, loadBulkJob, saveBulkJob } from '../../utils/bulkJob.js'
import { useHostRootStore as useRootStore } from '../../stores/host-root.js'

export default {
  name: 'p-m-bulk-rights',
  components: { PMRights },
  data () {
    return {
      phase: 'configure',
      removeRights: {},
      addRights: {},
      items: [],
      filteredCount: 0,
      running: false,
      stopRequested: false,
      currentPid: '',
      hasStarted: false,
      configurationError: ''
    }
  },
  computed: {
    rightsEditorOptions () {
      const instance = useRootStore().instanceconfig
      return {
        showOwner: false,
        showPersons: instance.accessrestrictions_showpersons,
        showAccounts: instance.accessrestrictions_showaccounts,
        showEduPersonAffiliation: instance.accessrestrictions_showedupersonaffiliation,
        showOrgUnits: instance.accessrestrictions_showorgunits,
        showGroups: instance.accessrestrictions_showgroups
      }
    },
    completedCount () {
      return this.items.filter(item => item.status !== 'pending').length
    },
    progress () {
      return this.items.length ? (this.completedCount / this.items.length) * 100 : 0
    },
    hasPending () {
      return this.items.some(item => item.status === 'pending')
    },
    canEditForeignObjects () {
      const user = useRootStore().user || {}
      return !!user.isadmin || (user.roles || []).some(role => role === 'admin' || role === 'superuser')
    }
  },
  mounted () {
    if (!useRootStore().capabilities.includes('bulk_access_rights_edit')) {
      useRootStore().setAlerts([{ type: 'error', msg: this.$t('You are not authorized to use the bulk access rights editor.') }])
      this.$router.replace(this.localePath ? this.localePath('/search') : '/search')
      return
    }
    try {
      const saved = loadBulkJob(window.localStorage, BULK_RIGHTS_STORAGE_KEY)
      if (!saved) return
      this.phase = saved.phase || 'configure'
      this.removeRights = saved.removeRights || {}
      this.addRights = saved.addRights || {}
      this.items = saved.items || []
      this.filteredCount = saved.filteredCount || 0
      this.hasStarted = saved.hasStarted || false
    } catch (error) {
      this.configurationError = this.$t('The saved bulk edit job could not be loaded.')
      console.error(error)
    }
  },
  methods: {
    persist () {
      saveBulkJob(window.localStorage, {
        phase: this.phase,
        removeRights: this.removeRights,
        addRights: this.addRights,
        items: this.items,
        filteredCount: this.filteredCount,
        hasStarted: this.hasStarted
      }, BULK_RIGHTS_STORAGE_KEY)
    },
    async objectContext (item) {
      const response = await this.$axios.get(`/object/${item.pid}/info`, {
        headers: { 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      return {
        owner: item.owner || response.data.info?.owner?.username || '',
        cmodel: item.cmodel || response.data.info?.cmodel || ''
      }
    },
    async prepareQueue () {
      this.configurationError = ''
      if (!Object.keys(this.removeRights).length && !Object.keys(this.addRights).length) {
        this.configurationError = this.$t('Add at least one access restriction.')
        return
      }
      const saved = loadBulkJob(window.localStorage, BULK_RIGHTS_STORAGE_KEY) || {}
      const selected = saved.items || []
      const eligible = []
      for (const item of selected) {
        try {
          const context = await this.objectContext(item)
          const ownsObject = context.owner === useRootStore().user.username
          const supportsRights = context.cmodel !== 'Collection'
          if ((this.canEditForeignObjects || ownsObject) && supportsRights) {
            eligible.push({ ...item, ...context })
          }
        } catch (error) {
          console.error(`Could not determine access-rights eligibility for ${item.pid}`, error)
        }
      }
      this.filteredCount = selected.length - eligible.length
      this.items = createBulkJobItems(eligible)
      this.phase = 'queue'
      this.persist()
    },
    async processItem (item) {
      const response = await this.$axios.get(`/object/${item.pid}/rights`, {
        headers: { 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      const rights = response.data.metadata?.rights || {}
      const result = applyBulkRightsChanges(rights, this.removeRights, this.addRights)
      if (!result.changed) {
        item.status = 'skipped'
        item.message = this.$t('No matching access restriction was found or the restriction already exists.')
        return
      }
      const data = new FormData()
      data.append('metadata', JSON.stringify({ metadata: { rights: result.rights } }))
      const saveResponse = await this.$axios.post(`/object/${item.pid}/rights`, data, {
        headers: { 'Content-Type': 'multipart/form-data', 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      if (saveResponse.status !== 200) {
        const message = saveResponse.data.alerts?.map(alert => alert.msg).filter(Boolean).join('; ')
        throw new Error(message || this.$t('Access rights could not be saved.'))
      }
      item.status = 'success'
      item.message = this.$t('Access rights updated')
    },
    async start () {
      this.running = true
      this.stopRequested = false
      this.hasStarted = true
      this.persist()
      for (const item of this.items) {
        if (this.stopRequested) break
        if (item.status !== 'pending') continue
        this.currentPid = item.pid
        try {
          await this.processItem(item)
        } catch (error) {
          item.status = 'error'
          item.message = error.response?.data?.alerts?.map(alert => alert.msg).filter(Boolean).join('; ')
            || error.message || String(error)
          console.error(`Bulk access rights edit failed for ${item.pid}`, error)
        }
        this.persist()
      }
      this.currentPid = ''
      this.running = false
      this.persist()
    },
    stop () {
      this.stopRequested = true
    },
    closeEditor () {
      clearBulkJob(window.localStorage, BULK_RIGHTS_STORAGE_KEY)
      this.$router.push(this.localePath ? this.localePath('/search') : '/search')
    },
    statusType (status) {
      return { success: 'success', error: 'error', skipped: 'info' }[status] || 'info'
    },
    statusLabel (status) {
      return { success: 'Successfully edited', error: 'Failed', skipped: 'Skipped' }[status] || status
    }
  }
}
</script>
