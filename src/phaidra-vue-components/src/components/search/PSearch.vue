<template>
    <v-row no-gutters>
      <v-col md="9" cols="12" class="results-column pr-2">
        <v-row align="start" class="pt-2 pb-4">
          <v-col md="6" cols="12">
            <p-search-autocomplete
              :placeholder="$t('SEARCH_PLACEHOLDER')"
              name="autocomplete"
              :initValue="q"
              :customParams="{ token: 'dev' }"
              :classes="{ input: 'form-control', wrapper: 'input-wrapper'}"
              :onSelect="handleSelect"
              solo
              :messages="[ total + ' ' + $t('objects') ]"
            ></p-search-autocomplete>
             <a href="#filters" class="skip-link d-sr-only-focusable">{{ $t('Go to Search Filters') }}</a>
             <div class="d-flex align-center full-text-checkbox-wrapper">
               <v-checkbox
                v-model="extracted_text"
                @change="search"
                :label="$t('Full-text Search')"
                hide-details
                density="compact"
                class="mt-0"
              >
              </v-checkbox>
              <div v-if="allBooks" class="d-flex align-center ml-1">
                <v-tooltip location="bottom" color="warning">
                  <template v-slot:activator="{ props }">
                    <v-icon
                      color="warning"
                      theme="dark"
                      v-bind="props"
                    >
                      mdi-alert
                    </v-icon>
                  </template>
                  <span>{{ $t('The book limit has been reached for the search. Please add more filters to narrow down the results.') }}</span>
                </v-tooltip>
              </div>
             </div>
          </v-col>
          <v-col  md="6" cols="12">
            <p-search-toolbar
              :setSort="setSort"
              :sortIsActive="sortIsActive"
              :link="link"
              :toggleSelection="toggleSelection"
              :selectioncheck="selectioncheck"
              :csvExport="csvExport"
              :csvExporting="csvExporting"
              :signedin="signedin"
            />
          </v-col>
        </v-row>
        <v-row class="d-md-none">
          <v-bottom-sheet v-model="filterdialog" scrollable>
            <template v-slot:activator="{ props }">
              <v-btn class="ml-4 mb-6" color="primary" v-bind="props">{{ $t('Filters') }}</v-btn>
            </template>
            <v-card height="400px">
              <v-card-title>
                <h2 class="text-title-large font-weight-light text-white">{{ $t('Filters') }}</h2>
                <v-spacer></v-spacer>
                <v-icon-btn variant="text" color="white" icon="mdi-close" @click="filterdialog = !filterdialog" :aria-label="$t('Close')" />
              </v-card-title>
              <v-card-text>
                <p-search-filters
                  :search="search"
                  :facetQueries="facetQueries"
                  :persAuthorsProp="persAuthors"
                  :corpAuthorsProp="corpAuthors"
                  :rolesProp="roles"
                  :ownerProp="owner"
                  :accessibilityControlProp="accessibilityControl"
                  :accessibilityFeatureProp="accessibilityFeature"
                  :accessibilityHazardProp="accessibilityHazard"
                ></p-search-filters>
              </v-card-text>
              <v-divider></v-divider>
            </v-card>
          </v-bottom-sheet>
        </v-row>
        <v-row v-if="inCollection" no-gutters class="mb-4">
          <v-col cols="12">
            <v-btn color="primary">
              {{ $t('Members of') }}<component class="ml-1 text-white" :is="PhaidraLink" :to="detailRouteTo(inCollection)">{{ inCollection }}</component>
              <template #append>
                <v-icon-btn
                  icon="mdi-close"
                  size="small"
                  variant="text"
                  :aria-label="$t('Remove collection filter')"
                  @click.stop="removeCollectionFilter"
                />
              </template>
            </v-btn>
          </v-col>
        </v-row>
        <v-row no-gutters>
          <v-pagination
          :wrapper-aria-label="$t('pagination')"
          :page-aria-label="$t('page')"
          :previous-aria-label="$t('previous')"
          :next-aria-label="$t('next')"
          :current-page-aria-label="$t('currentPage')" 
          v-if="total>pagesize" v-bind:length="totalPages" :total-visible="paginationTotalVisible" v-model="page" class="mb-8 w-100 flex-grow-1 overflow-x-hidden" />
          <p-search-results
            :docs="docs"
            :total="total"
            :selectioncheck="selectioncheck"
            :getallresults="getAllResults">
          </p-search-results>
          <v-pagination
          :wrapper-aria-label="$t('pagination')"
          :page-aria-label="$t('page')"
          :previous-aria-label="$t('previous')"
          :next-aria-label="$t('next')"
          :current-page-aria-label="$t('currentPage')"
          v-if="total>pagesize" v-bind:length="totalPages" :total-visible="paginationTotalVisible" v-model="page" class="mb-3 w-100 flex-grow-1 overflow-x-hidden" />
        </v-row>
      </v-col>
      <v-col cols="3" class="d-none d-md-block pa-3 pt-2">
        <h2 id="filters" class="h5 font-weight-light">{{ $t('Filters') }}</h2>
        <v-divider class="mt-3 divider"></v-divider>
        <p-search-filters
          ref="searchFilters"
          :search="search"
          :facetQueries="facetQueries"
          :persAuthorsProp="persAuthors"
          :corpAuthorsProp="corpAuthors"
          :rolesProp="roles"
          :ownerProp="owner"
          :accessibilityControlProp="accessibilityControl"
          :accessibilityFeatureProp="accessibilityFeature"
          :accessibilityHazardProp="accessibilityHazard"
          ></p-search-filters>
      </v-col>
      <v-dialog v-model="limitdialog" width="500">
        <v-card>
          <v-card-title class="text-title-large font-weight-light text-white">{{ $t('Selection limit') }}</v-card-title>
          <v-card-text class="mt-4">
            {{ $t('SELECTION_LIMIT', { limit: searchSelectionLimit }) }}
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn variant="outlined" @click="limitdialog = false">{{ $t("Close") }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
</template>

<script>
import { useHostRootStore as useRootStore } from '../../stores/host-root'
import { useVocabularyStore } from '../../stores/vocabulary'
import { useSearchStore } from '../../stores/search'
import qs from 'qs'
import PSearchAutocomplete from './PSearchAutocomplete'
import PSearchResults from './PSearchResults'
import PSearchFilters from './PSearchFilters'
import PSearchToolbar from './PSearchToolbar'
import '@/compiled-icons/fontello-sort-name-up'
import '@/compiled-icons/fontello-sort-name-down'
import '@/compiled-icons/fontello-sort-number-up'
import '@/compiled-icons/fontello-sort-number-down'
import '@/compiled-icons/material-content-link'
import '@/compiled-icons/material-action-bookmark'
import '@/compiled-icons/material-toggle-check-box-outline-blank'
import { buildDateFacet, updateFacetQueries, persAuthors, corpAuthors, deactivateFacetQueries, buildAccessibilityFacet, buildObjectTypeFacet } from './facets'
import { buildParams, buildSearchDef, sortdef } from './utils'
import { setSearchParams } from './location'
import { resolveSearchSelectionLimit } from '../../utils/searchSelectionLimit'
import { vocabulary } from '../../mixins/vocabulary'
import phaidraNavigation from '../../mixins/phaidraNavigation'

export default {
  name: 'p-search',
  mixins: [phaidraNavigation, vocabulary],
  components: {
    PSearchAutocomplete,
    PSearchResults,
    PSearchFilters,
    PSearchToolbar
  },
  computed: {
    page: {
      get() {
        return this.currentPage
      },
      set(value) {
        const pageChanged = this.currentPage !== value
        this.currentPage = value
        this.search()
        if (pageChanged) {
          window.scrollTo(0, 0)
        }
      }
    },
    totalPages: function () {
      return Math.ceil(this.total / this.pagesize)
    },
    paginationTotalVisible: function () {
      return this.$vuetify.display.mdAndDown ? undefined : 10
    },
    instance: function () {
      return useRootStore()?.instanceconfig ?? {}
    },
    searchFiltersIncludeExclude: function () {
      return this.instance?.search_filters_include_exclude === true
    },
    searchSelectionLimit: function () {
      return resolveSearchSelectionLimit(this.instance)
    }
  },
  props: {
    signedin: {
      type: Number,
      default: 0
    },
    collection: {
      type: String,
      default: ''
    },
    ownerProp: {
      type: String,
      default: ''
    }
  },
  methods: {
    constructAssociationQueries: function (orgArray) {
      let associationQueries = []
      for (let orgUnit of orgArray) {
        let item = {
          id: orgUnit['@id'],
          label: orgUnit['skos:prefLabel'][this.$i18n.locale],
          query: `association_id:\"${orgUnit['@id']}\"`
        }
        if (orgUnit['subunits'] && orgUnit['subunits'].length) {
          item.childFacet = { queries: this.constructAssociationQueries(orgUnit['subunits']) }
        }
        associationQueries.push(item)
      }
      return associationQueries
    },
    csvExport: async function () {
      const { saveAs } = await import("file-saver");
      let { searchdefarr, ands } = buildSearchDef(this)
      let params = buildParams(this, ands)
      if (this.inCollection) {
        const pid = this.inCollection.replace(/[o:]/g, '')
        params.sort = `pos_in_o_${pid} asc, created asc, pid asc`
      }
      // we only need count now
      params.rows = 0

      this.csvExporting = true
      try {
        useRootStore().setLoading(true)
        let response = await this.$axios.request({
          method: 'POST',
          url: '/search/select',
          data: qs.stringify(params, { arrayFormat: 'repeat' }),
          headers: {
            'content-type': 'application/x-www-form-urlencoded'
          }
        })
        params.rows = response.data.response.numFound
        params.indent = 'on'
        params.wt = 'csv'
        params.fl = ['pid', 'dc_title', 'dc_creator', 'dc_contributor', 'dc_description', 'dc_language', 'dc_subject', 'dc_subject_eng', 'dc_subject_deu', 'dc_subject_ita', 'dc_rights', 'bib_published', 'dc_identifier', 'owner', 'dc_format', 'edm_hastype', 'resourcetype', 'created', 'modified', 'size', 'is_in_container:ismemberof', 'is_in_collection:ispartof']
        params['fl.alias'] = ''
        await this.$axios.request({
          method: 'POST',
          url: '/search/select',
          data: qs.stringify(params, { encodeValuesOnly: true, indices: false }),
          headers: {
            'content-type': 'application/x-www-form-urlencoded'
          },
          mode: 'cors'
        })
          .then(function (response) { return response.data })
          .then(function (text) {
            var blob = new Blob([text], {
              type: 'text/csv;charset=utf-8'
            })
            saveAs(blob, 'search-results.csv')
          })
      } catch (error) {
        console.log(error)
        useRootStore().setAlerts([{ type: 'danger', msg: error }])
      } finally {
        useRootStore().setLoading(false)
        this.csvExporting = false
      }
    },
    search: async function (options) {
      // `options` are combined into the PSearch component. The later are sent
      // over from child components: e.g. SearchFilters.
      // This allows us the buildSearchDef/buildParams functions to pick out
      // whatever properties they might need.

      // exclude 'collection' from above manipulation, since it's only passed as a prop
      if (options && Object.prototype.hasOwnProperty.call(options, 'collection')) {
        this.inCollection = options.collection || ''
        delete options.collection
      } else if (this.$route.query.collection) {
        this.inCollection = this.$route.query.collection
      }

      Object.assign(this, options)

      if (this.instance?.searchbaseands) {
        this['baseAnds'] = this.instance.searchbaseands
      }

      let { searchdefarr, ands } = buildSearchDef(this)
      let params = buildParams(this, ands)
      if (this.inCollection) {
        const pid = this.inCollection.replace(/[o:]/g, '')
        const activeSortLength = this.sortdef.filter(x => x.active).length
        if (!activeSortLength) {
          params.sort = `pos_in_o_${pid} asc, created asc, pid asc`
        }
      }
      if (this.extracted_text) {
        params.extracted_text = 'include'
      }
      if (process.browser) {
        this.link = location.protocol + '//' + location.host + location.pathname + '?' + searchdefarr.join('&')
        window.history.replaceState(window.history.state, '', this.link)
      }

      try {
        useRootStore().setLoading(true)
        let response = await this.$axios.request({
          method: 'POST',
          url: '/search/select',
          data: qs.stringify(params, { arrayFormat: 'repeat' }),
          headers: {
            'content-type': 'application/x-www-form-urlencoded'
          }
        })
        useRootStore().setLoading(false)
        this.allBooks = response.headers['x-query-scope'] ? true : false
        this.docs = response.data.response.docs
        this.total = response.data.response.numFound
        this.facet_counts = response.data.facet_counts
        updateFacetQueries(response.data.facet_counts.facet_queries, this.facetQueries)
        this.$nextTick(() => {
          this.$forceUpdate()
        })
      } catch (error) {
        useRootStore().setLoading(false)
        console.log(error)
        useRootStore().setAlerts([{ type: 'danger', msg: error }])
      }
    },
    handleSelect: function ({ term, payload }) {
      // called from Autocomplete
      // When an item has been clicked on explicitly - issue a quoted search on it's title,
      // otherwise too many unrealted results are returned
      this.q = payload ? `"${payload}"` : term
      this.search()
    },
    getAllResults: async function () {
      if (this.total > this.searchSelectionLimit) {
        this.limitdialog = true
      } else {
        let { ands } = buildSearchDef(this)
        let params = buildParams(this, ands)
        params.page = 0
        params.rows = this.total
        params.fl = ['pid', 'dc_title', 'owner', 'cmodel']
        try {
          useRootStore().setLoading(true)
          let response = await this.$axios.request({
            method: 'POST',
            url: '/search/select',
            data: qs.stringify(params, { arrayFormat: 'repeat' }),
            headers: {
              'content-type': 'application/x-www-form-urlencoded'
            }
          })
          useRootStore().setLoading(false)
          return response.data.response.docs
        } catch (error) {
          console.log(error)
          useRootStore().setAlerts([{ type: 'danger', msg: error }])
          useRootStore().setLoading(false)
        }
      }
    },
    setSort: function (sort) {
      for (let i = 0; i < this.sortdef.length; i++) {
        if (this.sortdef[i].id === sort) {
          this.sortdef[i].active = !this.sortdef[i].active
        } else {
          this.sortdef[i].active = false
        }
      }
      this.search()
    },
    sortIsActive: function (sort) {
      for (let i = 0; i < this.sortdef.length; i++) {
        if (this.sortdef[i].id === sort) {
          return this.sortdef[i].active
        }
      }
    },
    removeCollectionFilter: function () {
      this.search({ collection: '' })
    },
    resetSearchParams: function () {
      this.q = ''
      this.inCollection = ''
      this.owner = ''
      // TODO pass showAuthorFiler
      // and showRoleFilter to searchFilters
      // as props so that we can hide toggle them off here
      // the same for roles
      this.corpAuthors.values = []
      this.persAuthors.values = []
      this.roles = []
      this.accessibilityControl = []
      this.accessibilityFeature = []
      this.accessibilityHazard = []
      this.currentPage = 1
      this.pagesize = 10
      for (let i = 0; i < this.sortdef.length; i++) {
        this.sortdef[i].active = false
      }
      console.log(this.facetQueries)
      for (let fq of this.facetQueries) {
        // resetable might be set to false in case this search should
        // work only in limited scope (eg only in a particular collection)
        if (fq.resetable) {
          for (let q of fq.queries) {
            q.active = false
          }
          deactivateFacetQueries(fq)
        }
      }
    },
    toggleSelection: function () {
      this.selectioncheck = !this.selectioncheck
    }
  },
  watch: {
    collection: function (col) {
      this.inCollection = col
      this.search()
    },
    ownerProp: function (owner) {
      this.owner = owner
      this.search()
    },
    '$route.params': async function () {
      if (this.$route.query.reset) {
        console.log('reseting search')
        this.resetSearchParams()
        if (this.$route.query.q) {
          this.q = this.$route.query.q
        } else {
          this.q = ''
        }
        if (this.$route.query.owner) {
          this.owner = this.$route.query.owner
          this.$refs.searchFilters.resetInit()
        } else {
          this.owner = ''
        }
        if (this.$route.query.collection) {
          this.inCollection = this.$route.query.collection
        } else {
          this.inCollection = ''
        }
        await this.search()
      }
    }
  },
  data() {
    return {
      link: '',
      limitdialog: false,
      linkdialog: false,
      selectioncheck: false,
      csvExporting: false,
      filterdialog: false,
      q: '',
      inCollection: this.collection,
      currentPage: 1,
      pagesize: 10,
      sortdef: JSON.parse(JSON.stringify(sortdef)),
      lang: 'en',
      facetQueries: [],
      extracted_text: false,
      corpAuthors,
      persAuthors,
      roles: [],
      owner: this.ownerProp,
      accessibilityControl: [],
      accessibilityFeature: [],
      accessibilityHazard: [],

      docs: [],
      total: 0,
      facet_counts: null,
      allBooks: false
    }
  },
  beforeRouteUpdate: async function (to, from, next) {
    if (to.query.reset) {
      console.log('beforeRouteUpdate reseting search')
      this.resetSearchParams()
      if (to.query.q) {
        this.q = to.query.q
      } else {
        this.q = ''
      }
      if (to.query.owner) {
        this.owner = to.query.owner
      } else {
        this.owner = ''
      }
      if (to.query.collection) {
        this.inCollection = to.query.collection
      } else {
        this.inCollection = ''
      }
    }
    await this.search()
    next()
  },
  beforeRouteEnter: async function (to, from, next) {
    next(async vm => {
      if (to.query.reset) {
        console.log('beforeRouteEnter reseting search')
        vm.resetSearchParams()
        if (to.query.q) {
          vm.q = to.query.q
        } else {
          vm.q = ''
        }
        if (to.query.owner) {
          vm.owner = to.query.owner
        } else {
          vm.owner = ''
        }
        if (to.query.collection) {
          vm.inCollection = to.query.collection
        } else {
          vm.inCollection = ''
        }
      }
      await vm.search()
    })
  },
  mounted: async function () {
    if (!this.vocabularies['orgunits'].loaded) {
      try {
        await useVocabularyStore().loadOrgUnits(this.$i18n.locale)
      } catch (e) {
        console.log('Failed to load org units', e)
      }
    }
    this.facetQueries = JSON.parse(JSON.stringify(useSearchStore().facetQueries));
    this.facetQueries = this.facetQueries.map(element => {
      if (element.id === 'created') {
        // Build date facet if configured in admin panel
        element = buildDateFacet()
      }
      if (element.id === 'a11y') {
        // Build accessibility facet if configured in admin panel
        element = buildAccessibilityFacet()
      }
      if (element.id === 'association' && !element?.queries?.length) {
        // Build association facet if configured in admin panel
        const tree = this.vocabularies['orgunits']['treeUnsorted']
        element.queries = tree?.length ? this.constructAssociationQueries(tree) : []
      }
      for (const q of element.queries || []) {
        if (this.searchFiltersIncludeExclude && q.resourcetype && !q.childFacet) {
          const terms = useVocabularyStore().getObjectTypeForResourceType(q.resourcetype, this.$i18n.locale)
          q.childFacet = buildObjectTypeFacet(q, terms, id => this.getLocalizedTermLabel('objecttype', id))
        }
      }
      return element
    });
    setSearchParams(this, this.$route.query)

    // This call is delayed because at this point
    // `setInstanceSolr` has not yet been executed and
    // the solr url is missing.
    setTimeout(() => { this.search() }, 100)
  }
}
</script>

<style scoped>
@media (min-width: 960px) {
  .results-column {
    border-right: 1px solid #bdbdbd;
  }
}

.divider {
  opacity: 1 !important;
  border-color: #bdbdbd !important;
}

svg {
  cursor: pointer
}

.theme--light.v-pagination .v-pagination__item--active {
  box-shadow: none;
  -webkit-box-shadow: none;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 10px;
}

.full-text-checkbox-wrapper {
  justify-content: flex-end;
  margin-top: -25px;
}
</style>
