<template>
  <v-container fluid>
    <h1 class="text-h4 font-weight-light mb-6">{{ $t('Bulk metadata editor') }}</h1>

    <template v-if="phase === 'configure'">
      <v-alert type="info" variant="tonal" class="mb-6">
        {{ $t('Bulk metadata changes only affect exact field values. Add the same field to both forms to replace an old value with a new value.') }}
      </v-alert>
      <p-i-form :form="removeForm" :excluded-field-ids="excludedFieldIds"
        :templating="false" :savetemplatebtn="false" :importing="false" :enablerights="false"
        :enablerelationships="false" :disablesave="true" :help="false" :feedback="false" />
      <p-i-form :form="addForm" :excluded-field-ids="excludedFieldIds"
        :templating="false" :savetemplatebtn="false" :importing="false" :enablerights="false"
        :enablerelationships="false" :disablesave="true" :help="false" :feedback="false" />
      <v-alert v-if="configurationError" type="error" variant="tonal" class="my-4">{{ configurationError }}</v-alert>
      <div class="d-flex justify-end ga-2 my-6">
        <v-btn variant="outlined" @click="closeEditor">{{ $t('Close editor') }}</v-btn>
        <v-btn color="primary" @click="prepareQueue">{{ $t('Continue') }}</v-btn>
      </div>
    </template>

    <template v-else>
      <v-alert v-if="filteredCount" type="info" variant="tonal" class="mb-4">
        {{ $t('{count} selected objects were excluded because they are not owned by you.', { count: filteredCount }) }}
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
import PIForm from '../input/PIForm.vue'
import jsonLd from '../../utils/json-ld.js'
import { applyBulkMetadataChanges } from '../../utils/bulkMetadata.js'
import { BULK_METADATA_STORAGE_KEY, clearBulkJob, createBulkJobItems, loadBulkJob, saveBulkJob } from '../../utils/bulkJob.js'
import { useHostRootStore as useRootStore } from '../../stores/host-root.js'

const EXCLUDED_FIELD_IDS = [
  'title', 'alternate-identifier', 'resource-type', 'resource-type-buttongroup',
  'filename', 'filename-readonly', 'file', 'mime-type', 'system-tag'
]

function emptyForm (title, id) {
  return { sections: [{ id, type: 'digitalobject', title, fields: [], disablemenu: true, outlined: true }] }
}

export default {
  name: 'p-m-bulk-editor',
  components: { PIForm },
  data () {
    return {
      phase: 'configure',
      removeForm: emptyForm('Fields / values to remove', 'bulk-remove'),
      addForm: emptyForm('Fields / values to add', 'bulk-add'),
      items: [],
      filteredCount: 0,
      running: false,
      stopRequested: false,
      currentPid: '',
      hasStarted: false,
      configurationError: '',
      excludedFieldIds: EXCLUDED_FIELD_IDS
    }
  },
  computed: {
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
    },
    isAdmin () {
      const user = useRootStore().user || {}
      return !!user.isadmin || (user.roles || []).includes('admin')
    }
  },
  mounted () {
    if (!useRootStore().capabilities.includes('bulk_metadata_edit')) {
      useRootStore().setAlerts([{ type: 'error', msg: this.$t('You are not authorized to use the bulk metadata editor.') }])
      this.$router.replace(this.localePath ? this.localePath('/search') : '/search')
      return
    }
    try {
      const saved = loadBulkJob(window.localStorage)
      if (!saved) return
      this.phase = saved.phase || 'configure'
      this.removeForm = saved.removeForm || this.removeForm
      this.addForm = saved.addForm || this.addForm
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
        removeForm: this.removeForm,
        addForm: this.addForm,
        items: this.items,
        filteredCount: this.filteredCount,
        hasStarted: this.hasStarted
      })
    },
    metadataFromForm (form) {
      return jsonLd.form2json(form)
    },
    async resolveOwner (item) {
      if (item.owner) return item.owner
      const response = await this.$axios.get(`/object/${item.pid}/info`, {
        headers: { 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      return response.data.info?.owner?.username || ''
    },
    async prepareQueue () {
      this.configurationError = ''
      const removeMetadata = this.metadataFromForm(this.removeForm)
      const addMetadata = this.metadataFromForm(this.addForm)
      if (!Object.keys(removeMetadata).length && !Object.keys(addMetadata).length) {
        this.configurationError = this.$t('Add at least one metadata field and value.')
        return
      }
      const saved = loadBulkJob(window.localStorage) || {}
      const selected = saved.items || []
      const owned = []
      for (const item of selected) {
        try {
          const owner = await this.resolveOwner(item)
          if (this.canEditForeignObjects || owner === useRootStore().user.username) owned.push({ ...item, owner })
        } catch (error) {
          console.error(`Could not determine owner for ${item.pid}`, error)
        }
      }
      this.filteredCount = selected.length - owned.length
      this.items = createBulkJobItems(owned)
      this.phase = 'queue'
      this.persist()
    },
    async processItem (item) {
      const response = await this.$axios.get(`/object/${item.pid}/metadata`, {
        params: { mode: 'resolved' },
        headers: { 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      const metadata = response.data.metadata?.['JSON-LD']
      if (!metadata) throw new Error(this.$t('No JSON-LD metadata returned.'))
      const result = applyBulkMetadataChanges(
        metadata,
        this.metadataFromForm(this.removeForm),
        this.metadataFromForm(this.addForm),
        { isAdmin: this.isAdmin }
      )
      if (!result.changed) {
        item.status = 'skipped'
        item.message = result.blockedLicense
          ? this.$t('License can only be changed from All rights reserved.')
          : this.$t('No matching value was found or the value already exists.')
        return
      }
      const data = new FormData()
      data.append('metadata', JSON.stringify({ metadata: { 'json-ld': result.metadata } }))
      const saveResponse = await this.$axios.post(`/object/${item.pid}/metadata`, data, {
        headers: { 'Content-Type': 'multipart/form-data', 'X-XSRF-TOKEN': useRootStore().user.token }
      })
      if (saveResponse.data.status !== 200) {
        const message = saveResponse.data.alerts?.map(alert => alert.msg).filter(Boolean).join('; ')
        throw new Error(message || this.$t('Metadata could not be saved.'))
      }
      item.status = 'success'
      item.message = this.$t('Metadata updated')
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
          console.error(`Bulk metadata edit failed for ${item.pid}`, error)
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
      clearBulkJob(window.localStorage, BULK_METADATA_STORAGE_KEY)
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
