<template>
  <v-container fluid class="pa-0">
    <v-row>
      <v-col cols="12">
        <p-i-form
          :form="form"
          :rights="rights"
          :enablerights="true"
          :enablerelationships="false"
          :enablepreview="true"
          :templating="false"
          :forcePreview="instanceconfig.forcePreview"
          :importing="false"
          :addbutton="true"
          :mouseoverfielddef="true"
          :help="false"
          :debug="false"
          :feedback="instanceconfig.feedback"
          :feedback-user="user"
          :feedback-context="'Upload'"
          :doiImport="instanceconfig.doiImport"
          :catalog-import="hasCatalogImportCapability"
          :catalog-import-mappings="catalogImportMappings"
          :disableChecksum="instanceconfig.disableChecksum"
          :deferred-upload="deferredUploadMode"
          :external-jobs="submitJobs"
          v-on:load-form="form = $event"
          v-on:load-rights="rights = $event"
          v-on:object-created="objectCreated($event)"
          v-on:form-input-resource-type="handleInputResourceType($event)"
          v-on:input-rights="rights = $event"
          :hideContainedInPages="instanceconfig.hideContainedInPages"
        ></p-i-form>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { usePageDocumentTitle } from '../../mixins/config'

definePageMeta({
  middleware: 'auth'
})
usePageDocumentTitle('Upload')
</script>

<script>
import { getCurrentInstance } from 'vue'
import { useRootStore } from '~/stores/root'
import { useVocabularyStore } from 'phaidra-vue-components/src/stores/vocabulary'
import arrays from "phaidra-vue-components/src/utils/arrays"
import fields from "phaidra-vue-components/src/utils/fields"
import { context } from "../../mixins/context"
import { config } from "../../mixins/config"
import { vocabulary } from "phaidra-vue-components/src/mixins/vocabulary"
import { submitDeepLink } from "../../mixins/submitDeepLink"
import { resolveInitialResourceType, parseResourceTypeFromQuery } from "../../utils/submitDeepLinkParams"
import { useGoTo } from 'vuetify'

export default {
  layout: "main",
  mixins: [context, config, vocabulary, submitDeepLink],
  setup() {
    const goTo = useGoTo()
    return { goTo }
  },
  computed: {
    hasCatalogImportCapability() {
      return useRootStore().capabilities.includes('submit_form:catalogfetchupload')
    },
    catalogImportMappings() {
      return Array.isArray(this.instanceconfig.marcimportmappings) && this.instanceconfig.marcimportmappings.length
        ? this.instanceconfig.marcimportmappings
        : ['univie-default']
    }
  },
  data() {
    return {
      form: { sections: [] },
      rights: {},
    };
  },
  methods: {
    addRemovedFieldsCol: function (rt) {
      for (let i = this.form.sections.length - 1; i >= 0; i--) {
        if (this.form.sections[i].type === "resourcelink") {
          this.form.sections.splice(i, 1);
        }
      }
      let haslicense = false;
      for (let s of this.form.sections) {
        for (let f of s.fields) {
          if (f.predicate === "edm:rights") {
            haslicense = true;
          }
        }
      }
      if (!haslicense) {
        let f = fields.getField("license")
        f.label = f.label + ' *'
        f.showValueDefinition = true;
        f.vocabulary = "alllicenses";
        this.form.sections[0].fields.push(f);
      }
      let hasfile = false;
      for (let s of this.form.sections) {
        for (let f of s.fields) {
          if (f.component === "p-file") {
            hasfile = true;
          }
        }
      }
      if (!hasfile && !this.deferredUploadMode) {
        let file = fields.getField("file");
        file.fileInputClass = "mb-2";
        file.showMimetype = false;
        file.backgroundColor = '#0063a620';
        this.form.sections[0].fields.splice(1, 0, file);
      }
      let hasObjectType2 = false;
      for (let s of this.form.sections) {
        for (let f of s.fields) {
          if (f.predicate === "edm:hasType") {
            hasObjectType2 = true;
            f.selectedTerms = [];
            f.label = this.$t('Object type') + ' *'
          }
        }
      }
      if (!hasObjectType2) {
        let otf2 = fields.getField("object-type-checkboxes");
        let rtv2;
        for (let s of this.form.sections) {
          for (let f of s.fields) {
            if (f.predicate === "dcterms:type") {
              rtv2 = f.value;
            }
          }
        }
        otf2.resourceType = rtv2;
        otf2.showLabel = true;
        otf2.label = this.$t('Object type') + ' *';
        otf2.ot4rt = this.instanceconfig?.data_ot4rt;
        this.form.sections[0].fields.splice(2, 0, otf2);
      }
    },
    markOefosMandatory: function () {
      if (this.instanceconfig.markmandatoryfnc) {
        if (this.instanceconfig.markmandatoryfnc === 'markMandatoryWithOefosAndAssoc') {
          for (const s of this.form.sections) {
            for (const f of s.fields) {
              if (f.component === 'p-subject-oefos') {
                f.label = this.$t('Subject (ÖFOS)') + ' *'
              }
            }
          }
        }
      }
    },
    unmarkOefosMandatory: function () {
      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.component === 'p-subject-oefos') {
            f.label = this.$t('Subject (ÖFOS)')
          }
        }
      }
    },
    handleInputResourceType: function (rt) {
      switch (rt) {
        case "https://pid.phaidra.org/vocabulary/44TN-P1S0":
          // add fields which were removed if switching from collection
          this.addRemovedFieldsCol(rt);
          // image => remove language
          for (let s of this.form.sections) {
            for (let f of s.fields) {
              if (f.predicate === "dcterms:language") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          this.markOefosMandatory()
          break;
        case "https://pid.phaidra.org/vocabulary/T8GH-F4V8":
          // link/resource => remove file field, add resourcelink section
          for (let s of this.form.sections) {
            for (let f of s.fields) {
              if (f.component === "p-file") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          // Add resourcelink section if not exists
          let hasResourcelink = false;
          for (let s of this.form.sections) {
            if (s.type === "resourcelink") {
              hasResourcelink = true;
              break;
            }
          }
          if (!hasResourcelink) {
            this.form.sections.splice(1, 0, {
              title: this.$t("Resource Link"),
              type: "resourcelink",
              id: (new Date()).getTime(),
              resourcelink: ""
            });
          }
          this.markOefosMandatory()
          break;
        case "https://pid.phaidra.org/vocabulary/GXS7-ENXJ":
          // collection => remove file, language, license, oefos and object type field
          // Remove resourcelink section if switching from Link type
          for (let i = this.form.sections.length - 1; i >= 0; i--) {
            if (this.form.sections[i].type === "resourcelink") {
              this.form.sections.splice(i, 1);
            }
          }
          for (let s of this.form.sections) {
            if (!s.fields) continue;
            for (let f of s.fields) {
              if (f.component === "p-file") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          for (let s of this.form.sections) {
            if (!s.fields) continue;
            for (let f of s.fields) {
              if (f.predicate === "dcterms:language") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          for (let s of this.form.sections) {
            if (!s.fields) continue;
            for (let f of s.fields) {
              if (f.predicate === "edm:hasType") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          for (let s of this.form.sections) {
            if (!s.fields) continue;
            for (let f of s.fields) {
              if (f.predicate === "edm:rights") {
                arrays.remove(s.fields, f);
                break;
              }
            }
          }
          this.unmarkOefosMandatory()
          break;
        default:
          // add fields which were removed if switching from collection
          this.addRemovedFieldsCol(rt);
          // add language (removed if switching from picture or collection)
          let hasLang = false;
          for (let s of this.form.sections) {
            for (let f of s.fields) {
              if (f.predicate === "dcterms:language") {
                hasLang = true;
              }
            }
          }
          if (!hasLang) {
            let lang = fields.getField("language");
            lang.value = this.$i18n.locale;
            lang.label = "Language of object";
            this.form.sections[0].fields.splice(4, 0, lang);
          }
          this.markOefosMandatory()
          break;
      }
      if (this.deferredUploadMode) {
        this.removeFileFields()
      }
    },
    objectCreated: function (event) {
      this.redirectAfterObjectCreated(event)
    },
    createForm: async function (self, index) {
      useVocabularyStore().sortObjectTypes(this.$i18n.locale);

      // mixin
      self.validationError = false;
      self.mandatoryFieldsFound = {};
      self.mandatoryFieldsFilled = {};

      if (this.instanceconfig.defaulttemplateid) {
        await this.loadSubmitTemplate(self, this.instanceconfig.defaulttemplateid)
      } else {

        self.form = {
          sections: [
            {
              title: null,
              type: "digitalobject",
              id: 1,
              fields: [],
            },
            {
              title: "Terminology services",
              mode: "expansion",
              addbutton: false,
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 2,
              fields: [],
            },
            {
              title: "Coverage",
              mode: "expansion",
              addbutton: false,
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 3,
              fields: [],
            },
            {
              title: "Project",
              mode: "expansion",
              addbutton: false,
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 4,
              fields: [],
            },
            {
              title: "Represented object",
              type: "phaidra:Subject",
              mode: "expansion",
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 5,
              fields: [],
            },
            {
              title: "Bibliographic metadata",
              mode: "expansion",
              addbutton: false,
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 6,
              fields: [],
            },
            {
              title: "Accessibility",
              mode: "expansion",
              addbutton: false,
              disablemenu: true,
              collapsed: true,
              outlined: true,
              id: 7,
              fields: [],
            }
          ],
        };

        let defaultResourceType = resolveInitialResourceType(self.$route.query);

        let rt = fields.getField("resource-type-buttongroup");
        rt.vocabulary = "resourcetypenocontainer";
        self.setResourceTypeFieldValue(rt, defaultResourceType);
        self.form.sections[0].fields.push(rt);

        if (!self.deferredUploadMode) {
          let file = fields.getField("file");
          file.fileInputClass = "mb-2";
          file.showMimetype = false;
          file.backgroundColor = '#0063a620';
          self.form.sections[0].fields.push(file);
        }

        let ot = fields.getField("object-type-checkboxes");
        ot.resourceType = defaultResourceType;
        ot.showLabel = true;
        ot.ot4rt = this.instanceconfig?.data_ot4rt;
        self.form.sections[0].fields.push(ot);

        self.form.sections[0].fields.push(fields.getField("title"));
        self.form.sections[0].fields.push(fields.getField("description"));

        let lang = fields.getField("language");
        lang.value = this.$i18n.locale;
        lang.label = "Language of object";
        self.form.sections[0].fields.push(lang);

        let kw = fields.getField("keyword");
        self.form.sections[0].fields.push(kw);

        let role = this.instanceconfig.extendedContribution
          ? fields.getField("role-extended")
          : fields.getField("role");
        role.ordergroup = "role";
        role.roleVocabulary = this.instanceconfig.extendedContribution
          ? "rolepredicate"
          : "submitrolepredicate";
        role.identifierType = "ids:orcid";
        role.showDefinitions = true;
        role.showIdentifier = true;
        role.removable = false;
        role.isParentSelectionDisabled = this.instanceconfig.isParentSelectionDisabled;
        self.form.sections[0].fields.push(role);

        self.form.sections[0].fields.push(fields.getField("oefos-subject"));
        let association = fields.getField("association");
        association.isParentSelectionDisabled = this.instanceconfig.isParentSelectionDisabled;
        self.form.sections[0].fields.push(association);

        let lic = fields.getField("license");
        lic.showValueDefinition = true;
        lic.vocabulary = "alllicenses";
        self.form.sections[0].fields.push(lic);

        self.form.sections[1].fields.push(fields.getField("gnd-subject"));
        self.form.sections[1].fields.push(fields.getField("bk-subject"));

        self.form.sections[2].fields.push(fields.getField("temporal-coverage"));
        let place = fields.getField("spatial-geonames");
        place.showtype = false;
        self.form.sections[2].fields.push(place);

        self.form.sections[3].fields.push(fields.getField("project"));

        self.form.sections[4].fields.push(fields.getField("date-edtf"));
        self.form.sections[4].fields.push(fields.getField("inscription"));
        self.form.sections[4].fields.push(fields.getField("shelf-mark"));
        self.form.sections[4].fields.push(fields.getField("accession-number"));
        self.form.sections[4].fields.push(fields.getField("provenance"));
        self.form.sections[4].fields.push(fields.getField("production-company"));
        self.form.sections[4].fields.push(fields.getField("production-place"));
        self.form.sections[4].fields.push(fields.getField("physical-location"));
        self.form.sections[4].fields.push(fields.getField("condition-note"));
        self.form.sections[4].fields.push(fields.getField("height"));
        self.form.sections[4].fields.push(fields.getField("width"));
        self.form.sections[4].fields.push(fields.getField("depth"));
        self.form.sections[4].fields.push(fields.getField("diameter"));
        self.form.sections[4].fields.push(fields.getField("material-text"));
        self.form.sections[4].fields.push(fields.getField("technique-text"));

        self.form.sections[5].fields.push(fields.getField("alternate-identifier"))
        let published = fields.getField("date-edtf")
        published.type = 'dcterms:issued'
        self.form.sections[5].fields.push(published)
        self.form.sections[5].fields.push(fields.getField("volume"));
        self.form.sections[5].fields.push(fields.getField("issue"));
        self.form.sections[5].fields.push(fields.getField("page-start"));
        self.form.sections[5].fields.push(fields.getField("page-end"));
        let publ = fields.getField("bf-publication")
        publ.isParentSelectionDisabled = this.instanceconfig.isParentSelectionDisabled;
        self.form.sections[5].fields.push(publ);
        self.form.sections[5].fields.push(fields.getField("series"));
        let containedIn = fields.getField("contained-in");
        containedIn.isParentSelectionDisabled = this.instanceconfig.isParentSelectionDisabled;
        self.form.sections[5].fields.push(containedIn);        

        let ac1 = fields.getField("accessibility-control")
        ac1.multiplicable = true
        ac1.showValueDefinition = true;
        self.form.sections[6].fields.push(ac1);
        let ac2 = fields.getField("access-mode")
        ac2.multiplicable = true
        ac2.showValueDefinition = true;
        self.form.sections[6].fields.push(ac2);
        let ac3 = fields.getField("accessibility-hazard")
        ac3.multiplicable = true
        ac3.showValueDefinition = true;
        self.form.sections[6].fields.push(ac3);
        let ac4 = fields.getField("accessibility-feature")
        ac4.multiplicable = true
        ac4.showValueDefinition = true;
        self.form.sections[6].fields.push(ac4);
      }

      if (parseResourceTypeFromQuery(self.$route.query)) {
        self.handleInputResourceType(
          resolveInitialResourceType(self.$route.query)
        )
      }

      for (let s of self.form.sections) {
        for (let f of s.fields) {
          f.configurable = false
          if (f.predicate === 'schema:pageStart' || f.predicate === 'schema:pageEnd') {
            f.multilingual = false
            f.language = ''
            f.allowLanguageCancel = false
          } else {
            f.multilingual = true
          }
          for (let prop of Object.keys(f)) {
            switch (prop) {
              case "language":
                f.language = self.$i18n.locale;
                break;
              case "nameLanguage":
                f.nameLanguage = self.$i18n.locale;
                break;
              case "funderNameLanguage":
                f.funderNameLanguage = self.$i18n.locale;
                break;
              case "descriptionLanguage":
                f.descriptionLanguage = self.$i18n.locale;
                break;
              case "titleLanguage":
                f.titleLanguage = self.$i18n.locale;
                break;
              case "citationLanguage":
                f.citationLanguage = self.$i18n.locale;
                break;
            }
          }
        }
      }
      
      this.applyDeepLinkPrefill()
    },
  },
  created: async function () {
    if (!this.form || !Array.isArray(this.form.sections) || this.form.sections.length === 0) {
      await this.createForm(this)
    }
  },
  beforeRouteUpdate: async function (to, from, next) {
    const self = getCurrentInstance()?.proxy
    await self.createForm(self)
    next()
  },
};
</script>