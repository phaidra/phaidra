<template>
  <v-container fluid>
    <v-row class="mt-8">
      <v-col cols="3">
        <p-i-file
          v-bind="filefield"
          v-on:input-file="setFilename(filefield, $event)"
        ></p-i-file>
      </v-col>
      <v-col cols="3">
        <v-autocomplete
          @update:model-value="setLicense($event)"
          :items="vocabularies['alllicenses'].terms"
          item-value="@id"
          :filter="autocompleteFilter"
          hide-no-data
          variant="filled"
          :label="$t('License')"
          return-object
          clearable
          :disabled="licenseDisabled"
        >
          <template #item="{ props, internalItem }">
            <v-list-item v-bind="props" lines="two">
              <v-list-item-title v-html="`${getLocalizedTermLabel('alllicenses', internalItem.raw['@id'])}`"></v-list-item-title>
              <v-list-item-subtitle v-html="`${internalItem.raw['@id']}`"></v-list-item-subtitle>
            </v-list-item>
          </template>
          <template #selection="{ internalItem }">
            <span v-html="`${getLocalizedTermLabel('alllicenses', internalItem.raw['@id'])}`"></span>
          </template>
      </v-autocomplete>
      </v-col>
      <v-col cols="3">
        <v-select
          v-model="selectedMapping"
          :items="mappingOptions"
          item-title="title"
          item-value="value"
          variant="filled"
          :label="$t('MARC mapping')"
        ></v-select>
      </v-col>
      <v-col cols="3">
        <v-text-field
          v-model="acnumber"
          variant="filled"
          :label="$t('AC number')"
        ></v-text-field>
      </v-col>
      <v-col cols="3">
        <v-btn color="success" variant="elevated" :disabled="!selectedMapping" @click="fetchMetadata()">{{  $t('Fetch metadata') }}</v-btn>
        <v-btn class="mr-4" color="primary" variant="elevated" @click="upload()" :disabled="!uploadEnabled">{{  'Upload ' + (createmethod === 'unknown' ? 'data' : createmethod) }}</v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="2">
        <p-i-select
          v-bind="objectypefield"
          v-on:input="selectInput(objectypefield, $event)"
        ></p-i-select>
      </v-col>
      <v-col cols="5">
        <p-i-association
          v-bind="associationfield"
          v-on:input="selectInput(associationfield, $event)"
        ></p-i-association>
      </v-col>
      <v-col cols="5">
        <p-i-subject-oefos
          v-bind="oefosfield"
          v-on:input="oefosfield.value=$event"
          v-on:resolve="updateVocSubject(oefosfield, $event)"
        ></p-i-subject-oefos>
      </v-col>
    </v-row>
    <!-- <v-row>{{ jsonldOrig }}</v-row>  -->
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="text-title-large font-weight-light text-white">{{ $t('Metadata preview') }}</v-card-title>
          <v-card-text>
            <v-container class="mt-6">
              <p-d-jsonld
                :jsonld="jsonld"
                :key="JSON.stringify(jsonld)"
              ></p-d-jsonld>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-row class="mx-4" v-if="uploadProgress">
      <v-col cols="12">
        <v-row no-gutters>
          <v-progress-linear :indeterminate="uploadProgress === 100" v-model="uploadProgress" color="primary"></v-progress-linear>
        </v-row>
        <v-row no-gutters class="text-primary mt-1">
          <span v-if="uploadProgress < 100">{{ $t('Uploading...') + ' ' + Math.ceil(uploadProgress) }}%</span>
          <span v-else>{{ $t('Processing...') }}</span>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
definePageMeta({
  middleware: 'auth'
})
</script>

<script>
import { useRootStore } from '~/stores/root'
import jsonLdUtils from 'phaidra-vue-components/src/utils/json-ld'
import { mimeToCreateMethod } from 'phaidra-vue-components/src/utils/mimetypes'
import { context } from "../../mixins/context"
import { config } from "../../mixins/config"
import { vocabulary } from "phaidra-vue-components/src/mixins/vocabulary"
import { useGoTo } from 'vuetify'

export default {
  layout: "main",
  setup() {
    const goTo = useGoTo()
    return { goTo }
  },
  mixins: [context, config, vocabulary],
  computed: {
    mappingOptions() {
      const labels = {
        'univie-default': 'University of Vienna (default)',
        'vetmeduni-default': 'Veterinary Medicine University Vienna (default)'
      }
      const configured = Array.isArray(this.instanceconfig.marcimportmappings) && this.instanceconfig.marcimportmappings.length
        ? this.instanceconfig.marcimportmappings
        : ['univie-default']
      return configured.filter(value => labels[value]).map(value => ({ title: this.$t(labels[value]), value }))
    },
    uploadEnabled() {
      return this.licensefield.value !== '' && 
      this.filefield.value !== '' && 
      this.acnumber !== '' && 
      Object.keys(this.jsonld).length > 3
    }
  },
  data() {
    return {
      jsonld: {},
      jsonldOrig: {},
      rights: {},
      acnumber: '',
      selectedMapping: null,
      createmethod: 'unknown',
      uploadBtnLabel: 'Upload data',
      uploadProgress: 0,
      licenseDisabled: false,
      filefield: {
        id: 'file',
        fieldname: 'File',
        predicate: 'ebucore:filename',
        component: 'p-file',
        label: 'File to upload',
        mimeLabel: 'File type',
        value: '',
        mimetype: '',
        autoMimetype: false,
        fileErrorMessages: [],
        mimetypeErrorMessages: [],
        showMimetype: false,
        definition: 'File input.'
      },
      licensefield: {
        id: 'license',
        fieldname: 'License',
        predicate: 'edm:rights',
        component: 'p-select',
        vocabulary: 'alllicenses',
        label: 'License',
        value: '',
        'skos:prefLabel': [],
        errorMessages: [],
        definition: 'The value will indicate the copyright, usage and access rights that apply to this digital representation.'
      },
      objectypefield: {
        id: 'object-type',
        fieldname: 'Object type',
        predicate: 'edm:hasType',
        component: 'p-select',
        vocabulary: 'objecttype',
        multiplicable: false,
        label: 'Object type',
        value: 'https://pid.phaidra.org/vocabulary/47QB-8QF1',
        'skos:prefLabel': [],
        errorMessages: [],
        definition: 'This property relates a resource with the concepts it belongs to. It does not capture aboutness. Example: Photography',
        helptext: 'An object type represents real-world entity. For example, an object type can represent a photography, an interview, a lecture or a letter.'
      },
      associationfield: {
        id: 'association',
        fieldname: 'Association',
        predicate: 'rdax:P00009',
        component: 'p-association',
        multiplicable: false,
        label: 'Association',
        value:  {
          "@id": "https://pid.phaidra.org/univie-org/W2C2-DHA4",
          "@type": "foaf:Organization",
          "parent_id": "https://pid.phaidra.org/univie-org/V2XH-NPJ9",
          "skos:notation": "A150",
          "skos:prefLabel": {
            "deu": "Bibliotheks- und Archivwesen",
            "eng": "Vienna University Library and Archive Services"
          },
        },
        'skos:prefLabel': [],
        definition: 'Relates an object to a corporate body who is associated with an object.'
      },
      oefosfield: {
        id: 'oefos-subject',
        fieldname: 'Subject (ÖFOS)',
        predicate: 'dcterms:subject',
        type: 'skos:Concept',
        component: 'p-subject-oefos',
        multiplicable: false,
        label: 'Subject (ÖFOS)',
        value: '',
        'rdfs:label': [],
        'skos:prefLabel': [],
        loadedpreflabel: '',
        definition: 'The topic of the resource, represented using a controlled vocabulary.'
      }
    };
  },
  methods: {
    setLicense: async function ($event) {
      this.licensefield.value = $event['@id']
      this.mergeFormFieldsToJsonld()
      
    },
    mergeFormFieldsToJsonld: function () {
      // we want to rewrite the vlaues we set before (jsonLdUtils.push_object would otherwise keep adding them), but not it these fields had values which came from alma mapping (if there were any)
      if (this.jsonldOrig) {
        if (this.jsonldOrig['edm:hasType']) {
          this.jsonld['edm:hasType'] = JSON.parse(JSON.stringify(this.jsonldOrig['edm:hasType']))
        } else {
          delete this.jsonld['edm:hasType']
        }

        if (this.jsonldOrig['dcterms:subject']) {
          this.jsonld['dcterms:subject'] = JSON.parse(JSON.stringify(this.jsonldOrig['dcterms:subject']))
        } else {
          delete this.jsonld['dcterms:subject']
        }

        if (this.jsonldOrig['rdax:P00009']) {
          this.jsonld['rdax:P00009'] = JSON.parse(JSON.stringify(this.jsonldOrig['rdax:P00009']))
        } else {
          delete this.jsonld['rdax:P00009']
        }

        if (this.jsonldOrig['edm:rights']) {
          this.jsonld['edm:rights'] = this.jsonldOrig['edm:rights'][0]
        } else {
          delete this.jsonld['edm:rights']
        }
      }      
      jsonLdUtils.push_object(this.jsonld, this.objectypefield.predicate, jsonLdUtils.get_json_object(this.objectypefield['skos:prefLabel'], null, 'skos:Concept', [this.objectypefield.value]))
      if (this.oefosfield.value) {
        jsonLdUtils.push_object(this.jsonld, this.oefosfield.predicate, jsonLdUtils.get_json_concept(this.oefosfield['skos:prefLabel'], this.oefosfield['rdfs:label'], 'skos:Concept', [this.oefosfield.value], this.oefosfield['skos:notation'] ? this.oefosfield['skos:notation'] : null))
      }
      jsonLdUtils.push_object(this.jsonld, this.associationfield.predicate, jsonLdUtils.get_json_object(this.associationfield['skos:prefLabel'], null, this.associationfield.type, [this.associationfield.value]))
      this.jsonld['edm:rights'] = [ this.licensefield.value ]
      this.jsonld['ebucore:filename'] = [ this.filefield.value ]
      this.jsonld['ebucore:hasMimeType'] = [ this.filefield.mimetype ]
    },
    fetchMetadata: async function () {

      useRootStore().setLoading(true)
      try {
        let response = await this.$axios.request({
          method: 'GET',
          url: '/alma/' + this.acnumber + '/jsonld',
          params: { mapping: this.selectedMapping }
        })
        if (response.data) {
          this.jsonldOrig = response.data.jsonld
          if (this.jsonldOrig['edm:rights']) {
            this.licensefield.value = this.jsonldOrig['edm:rights'][0]
          }
          this.jsonld = JSON.parse(JSON.stringify(this.jsonldOrig))
          this.mergeFormFieldsToJsonld()
        }
      } catch (error) {
        console.log(error)
      } finally {
        useRootStore().setLoading(false)
      }
    },
    upload: async function () {

      useRootStore().clearAlerts()
      if (this.licensefield.value === '') {
        useRootStore().setAlerts([{ type: 'error', msg: 'Missing license' }])
        return
      }

      if (!this.acnumber) {
        useRootStore().setAlerts([{ type: 'error', msg: 'Missing AC number' }])
        return
      }

      useRootStore().clearAlerts()
      if (!this.filefield.file) {
        useRootStore().setAlerts([{ type: 'error', msg: 'Missing file' }])
        this.goTo(0);
        return
      }
      
      var httpFormData = new FormData()
      httpFormData.append('file', this.filefield.file)
      httpFormData.append('mimetype', this.filefield.mimetype)
      httpFormData.append('metadata', JSON.stringify({ 'metadata': { 'json-ld': this.jsonld } }))
      
      let self = this
      useRootStore().setLoading(true)
      try {
        let response = await this.$axios.request({
          method: 'POST',
          url: '/' + this.createmethod + '/create',
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-XSRF-TOKEN': useRootStore().user.token
          },
          data: httpFormData,
          onUploadProgress: function (progressEvent) {
            self.uploadProgress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          }
        })
        if (response.data.alerts && response.data.alerts.length > 0) {
          useRootStore().setAlerts(response.data.alerts)
        }
        if (response.data.status === 200) {
          console.log(response.data)
          if (response.data.pid) {
            this.$router.push(this.localeLocation({ path: `/detail/${response.data.pid}` }));
            this.goTo(0);
          }
        }
      } catch (error) {
        console.log(error)
        useRootStore().setAlerts([{ type: 'error', msg: error }])
      } finally {
        this.goTo(0)
        useRootStore().setLoading(false)
        this.uploadProgress = 0
      }
    },
    setFilename: function (f, event) {
      f.value = event.name
      f.file = event
      console.log('browser mimetype:')
      console.log(event.type)
      if (event.type === '') {
        // if browser does not provide mimetype
        // try to match the extension with our vocabulary
        let ext = event.name.split('.').pop()
        console.log('no mimetype, using extension (' + ext + ') to search vocabulary')
        for (let mt of this.vocabularies['mimetypes'].terms) {
          for (let notation of mt['skos:notation']) {
            if (ext === notation) {
              console.log('found mimetype: ' + mt['@id'])
              f.mimetype = mt['@id']
            }
          }
        }
      } else {
        f.mimetype = event.type
      }

      this.createmethod = mimeToCreateMethod(f.mimetype)

      this.mergeFormFieldsToJsonld()
    },
    selectInput: function (f, event) {
      if (event) {
        f.value = event['@id']
        if (event['@type']) {
          f.type = event['@type']
        }
        if (event['skos:prefLabel']) {
          let preflabels = event['skos:prefLabel']
          f['skos:prefLabel'] = []
          Object.entries(preflabels).forEach(([key, value]) => {
            f['skos:prefLabel'].push({ '@value': value, '@language': key })
          })
        }
        if (event['rdfs:label']) {
          let rdfslabels = event['rdfs:label']
          if (rdfslabels) {
            f['rdfs:label'] = []
            Object.entries(rdfslabels).forEach(([key, value]) => {
              f['rdfs:label'].push({ '@value': value, '@language': key })
            })
          }
        }
        if (event['skos:notation']) {
          f['skos:notation'] = event['skos:notation']
        }
      } else {
        f.value = ''
        f['skos:prefLabel'] = []
        f['rdfs:label'] = []
        f['skos:notation'] = []
      }

      this.mergeFormFieldsToJsonld()
    },
    updateVocSubject: function (f, event) {
      if (event) {
        f.value = event['@id']
        if (event['@type']) {
          f.type = event['@type']
        }
        if (event['skos:prefLabel']) {
          let preflabels = event['skos:prefLabel']
          f['skos:prefLabel'] = []
          Object.entries(preflabels).forEach(([key, value]) => {
            f['skos:prefLabel'].push({ '@value': value, '@language': key })
          })
        }
        if (event['rdfs:label']) {
          let rdfslabels = event['rdfs:label']
          if (rdfslabels) {
            f['rdfs:label'] = []
            Object.entries(rdfslabels).forEach(([key, value]) => {
              f['rdfs:label'].push({ '@value': value, '@language': key })
            })
          }
        }
        if (event['skos:notation']) {
          f['skos:notation'] = event['skos:notation']
        }
      } else {
        f.value = ''
        f['skos:prefLabel'] = []
        f['rdfs:label'] = []
        f['skos:notation'] = []
      }

      this.mergeFormFieldsToJsonld()
    }
  },
  watch: {
    mappingOptions: {
      immediate: true,
      handler(options) {
        if (options.length === 1) {
          this.selectedMapping = options[0].value
        } else if (!options.some(option => option.value === this.selectedMapping)) {
          this.selectedMapping = null
        }
      }
    }
  }
};
</script>
