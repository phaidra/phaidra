<template>
  <client-only>
    <div>
      <v-btn color="primary" class="my-4" :to="backTo" prepend-icon="mdi-arrow-left">
        {{ $t(backLabel) }}
      </v-btn>
      <p-i-form :form="form" :targetpid="pid" :enablerights="false" :enablerelationships="false" :templating="false" :hideContainedInPages="instanceconfig.hideContainedInPages"
        :importing="false" :addbutton="true" :help="false" :debug="false" :feedback="false"
        :enableLicenseAdd="false"
        v-on:object-saved="objectSaved($event)" class="mt-4"></p-i-form>
    </div>
  </client-only>
</template>

<script setup>
import { usePageDocumentTitle } from '../../../mixins/config'

definePageMeta({
  middleware: 'auth'
})
usePageDocumentTitle('Edit metadata')
</script>

<script>
import { getCurrentInstance } from 'vue'
import { useRootStore } from '~/stores/root'
import jsonLd from "phaidra-vue-components/src/utils/json-ld"
import { context } from "../../../mixins/context"
import { config } from "../../../mixins/config"
import { vocabulary } from "phaidra-vue-components/src/mixins/vocabulary";
import { useGoTo } from 'vuetify'

export default {
  setup() {
    const goTo = useGoTo()
    return { goTo }
  },
  mixins: [context, config, vocabulary],
  data() {
    return {
      loading: false,
      form: {},
      parentpid: "",
    };
  },
  computed: {
    pid: function () {
      return this.$route.params.pid;
    },
    // Inactive objects are not in Solr; detail/info endpoints fail after save.
    returnToInactive() {
      return this.$route.query.from === 'inactive-objects'
    },
    backTo() {
      return this.returnToInactive
        ? this.localePath('/inactive-objects')
        : this.localePath(`/detail/${this.pid}`)
    },
    backLabel() {
      return this.returnToInactive ? 'Back to inactive objects' : 'Back to detail page'
    },
  },
  methods: {
    objectSaved: async function (pid) {
      useRootStore().setAlerts([{ type: 'success', key: 'object_metadata_saved_success', params: { o: pid }}])
      if (this.returnToInactive) {
        this.$router.push(this.localeLocation({ path: '/inactive-objects' }));
        this.goTo(0);
        return
      }
      // to save unnecessary loadings, fetchObjectInfo is skipped in Detail.vue if we return to the same pid
      // but it must be done after metadata edit, so re-load it here
      try {
        await useRootStore().fetchObjectInfo(pid);
      } catch (error) {
        // Inactive / not indexed: still leave the editor
        console.log('fetchObjectInfo after metadata save failed', error)
      }
      this.$router.push(this.localeLocation({ path: `/detail/${pid}` }));
      this.goTo(0);
    },
    postMetadataLoad: function (self, form) {
      let firstObjectTypeFound = false;
      for (let s of form.sections) {
        for (let f of s.fields) {
          if(f.component === 'p-association' || f.predicate === "rdax:P00009" || f.predicate === "role" || f.component === 'p-bf-publication' || f.component === 'p-contained-in') {
            f.isParentSelectionDisabled = this.instanceconfig.isParentSelectionDisabled || false
          }
          if (f.predicate === "edm:rights") {
            if (!this.user.isadmin && f.value !== "http://rightsstatements.org/vocab/InC/1.0/") {
              f.disabled = true;
            }
          }
          f.removable = true
          if (f.id && typeof f.id === "string" && f.id.includes("resource-type")) {
            f.removable = false
          }
          if (f.id && typeof f.id === "string" && f.id.includes("license") && f.value !== "http://rightsstatements.org/vocab/InC/1.0/") {
            f.removable = false
            if (!this.user.isadmin) {
              f.readonly = true
            }
          }
          if (f.id && typeof f.id === "string" && f.id.includes("mime-type")) {
            f.removable = false
          }
          // Make the first object-type field non-removable
          if (f.predicate === "edm:hasType" && !firstObjectTypeFound) {
            f.removable = false
            firstObjectTypeFound = true
          }
          if (f.predicate === "edm:hasType" && f.vocabulary === "objecttype") {
            f.showIds = true
          }
        }
        s.removable = true
      }
      self.form = form;
    },
    loadJsonld: async function (self, pid) {
      self.loading = true;
      try {
        let response = await self.$axios.request({
          method: "GET",
          url: "/object/" +
            pid +
            "/metadata",
          params: {
            mode: "resolved",
          },
        });
        if (response.data.alerts && response.data.alerts.length > 0) {
          useRootStore().setAlerts(response.data.alerts);
        }
        if (response.data.metadata["JSON-LD"]) {
          self.postMetadataLoad(
            self,
            this.json2form(response.data.metadata["JSON-LD"])
          );
        }
      } catch (error) {
        console.log(error);
      } finally {
        self.loading = false;
      }
    },
    json2form: function (jsonld) {
      return jsonLd.json2form(jsonld, null, this.vocabularies);
    },
  },
  created: async function () {
    useRootStore().setLoading(true)
    try {
      await this.loadJsonld(this, this.pid)
    } finally {
      useRootStore().setLoading(false)
    }
  },
  beforeRouteUpdate: function (to, from, next) {
    const self = getCurrentInstance()?.proxy
    useRootStore().setLoading(true)
    self.loadJsonld(self, to.params.pid).then(() => {
      useRootStore().setLoading(false)
      next()
    })
  },
};
</script>
