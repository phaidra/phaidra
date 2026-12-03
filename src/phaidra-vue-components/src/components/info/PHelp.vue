<template>
  <v-container fluid class="pa-0 help-guide">
    <div v-if="$i18n.locale === 'deu'">
      <p class="mb-6"><nuxt-link :to="'/metadata-fields-help'" target="_blank">Beschreibung aller vorhandenen Metadatenfelder</nuxt-link></p>
      <p-help-deu />
    </div>
    <div v-else>
      <p class="mb-6"><nuxt-link :to="'/metadata-fields-help'" target="_blank">Description of all existing metadata fields</nuxt-link></p>
      <p-help-eng />
    </div>
  </v-container>
</template>

<script>
import { useHostRootStore as useRootStore } from '../../stores/host-root'
import phaidraNavigation from '../../mixins/phaidraNavigation'
import PHelpEng from './PHelpEng.vue'
import PHelpDeu from './PHelpDeu.vue'

export default {
  name: 'p-help',
  mixins: [phaidraNavigation],
  components: {
    PHelpEng,
    PHelpDeu
  },
  props: {
    url: {
      type: String
    }
  },
  computed: {
    instanceconfig: function () {
      return useRootStore().instanceconfig
    }
  },
  provide () {
    return {
      helpChapterState: this.helpChapterState
    }
  },
  data() {
    return {
      loading: false,
      helpChapterState: { id: 's1' }
    }
  }
}
</script>

<style scoped>
.help-guide :deep(h2) {
  font-weight: 300;
  font-size: 2.125rem;
  line-height: 1.235;
  letter-spacing: 0.00735em;
  margin: 0 0 1.5rem;
}
.help-guide :deep(h3) {
  font-weight: 300;
  font-size: 1.5rem;
  line-height: 1.334;
  margin: 2rem 0 1rem;
}
.help-guide :deep(h4) {
  font-weight: 300;
  font-size: 1.25rem;
  line-height: 1.4;
  margin: 1.5rem 0 0.5rem;
}
.help-guide :deep(p) {
  line-height: 1.6;
  margin: 0 0 1rem;
}
.help-guide :deep(ul),
.help-guide :deep(ol) {
  line-height: 1.6;
  margin: 0 0 1rem;
  padding-left: 1.5rem;
}
.help-guide :deep(li) {
  margin-bottom: 0.35rem;
}
.help-guide :deep(li > p) {
  margin-bottom: 0.35rem;
}
.help-guide :deep(.v-table) {
  margin: 0.5rem 0 1.5rem;
}
</style>
