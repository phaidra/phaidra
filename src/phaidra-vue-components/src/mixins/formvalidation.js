import { allowedMimetypes } from '../utils/mimetypes'
import { isNonBlankString } from '../utils/stringValidation'
import { vuetifyGoTo } from '../utils/vuetifyGoToCompat'
import { resolveKeywordMaxLength } from '../utils/keywordMaxLength'
import fields from '../utils/fields'

const TITLE_FIELD_NAME = fields.getFieldName('title')
const DESCRIPTION_FIELD_NAME = fields.getFieldName('description')
const ROLE_FIELD_NAME = fields.getFieldName('role')
const KEYWORDS_FIELD_NAME = fields.getFieldName('keyword')
const LICENSE_FIELD_NAME = fields.getFieldName('license')
const RESOURCE_TYPE_FIELD_NAME = fields.getFieldName('resource-type')
const OBJECT_TYPE_FIELD_NAME = fields.getFieldName('object-type')
const ASSOCIATION_FIELD_NAME = fields.getFieldName('association')
const OEFOS_FIELD_NAME = fields.getFieldName('oefos-subject')
const FILE_FIELD_NAME = fields.getFieldName('file')

export const formvalidation = {
  data() {
    return {
      validationError: false,
      mandatoryFieldsFound: {},
      mandatoryFieldsValidated: {},
      allowedMimetypes
    }
  },
  computed: {
    mandatoryFieldsMissing() {
      return Object.keys(this.mandatoryFieldsFound).filter(key=>!this.mandatoryFieldsFound[key])
    },
    mandatoryFieldsIncomplete() {
      return Object.keys(this.mandatoryFieldsValidated).filter(key=>!this.mandatoryFieldsValidated[key])
    }
  },
  methods: {
    addAsterixIfNotPresent(value) {
      return value ? (value.includes('*') ? value : value + ' *') : value 
    },
    validateKeywordField(f) {
      f.errorMessages = []
      const max = resolveKeywordMaxLength(this.instanceconfig)
      const values = Array.isArray(f.value) ? f.value : []
      if (values.some(v => String(v ?? '').length > max)) {
        f.errorMessages.push(this.$t('Each keyword must be at most {max} characters.', { max }))
        this.validationError = true
      }
    },
    checkEntityField(f, { onAuthor, onAdvisor } = {}) {
      console.log('checking p[' + f.predicate + '] c[' + f.component + '] r[' + f.role + '] fn[' + f.firstname + '] ln[' + f.lastname + '] n[' + f.name + '] org[' + f.organization + '] orgtext[' + f.organizationText + ']')
      this.mandatoryFieldsFound[ROLE_FIELD_NAME] = true
      let hasEntityContent = false
      if (f.type === 'schema:Person') {
        hasEntityContent = isNonBlankString(f.firstname) ||
          isNonBlankString(f.lastname) ||
          isNonBlankString(f.name) ||
          isNonBlankString(f.identifierText)
      } else if (f.type === 'schema:Organization') {
        hasEntityContent = isNonBlankString(f.organization) ||
          isNonBlankString(f.organizationText) ||
          isNonBlankString(f.organizationSelectedName) ||
          isNonBlankString(f.identifierText)
      }
      if (!isNonBlankString(f.role) || !hasEntityContent) {
        return
      }
      this.mandatoryFieldsValidated[ROLE_FIELD_NAME] = true
      if (f.type === 'schema:Person') {
        if (f.role === 'role:aut' && onAuthor) {
          onAuthor()
        }
        if ((f.role === 'role:advisor' || f.role === 'role:dgs') && onAdvisor) {
          onAdvisor()
        }
      }
    },
    isNoteCheckboxWithLinkChecked(f) {
      return f.checked === true || f.value === true || f.value === f.note
    },
    validateRequiredNoteCheckboxes() {
      for (const s of this.form.sections) {
        if (!s.fields) continue
        for (const f of s.fields) {
          if (f.component !== 'p-note-checkbox-with-link') {
            continue
          }
          f.errorMessages = []
          if (f.required !== true) {
            continue
          }
          const fieldLabel = f.requiredFieldLabel || 'OER_ACCESSIBILITY_CHECK_LINK_LABEL'
          const isChecked = this.isNoteCheckboxWithLinkChecked(f)

          this.mandatoryFieldsFound[fieldLabel] = true
          if (Object.prototype.hasOwnProperty.call(this.mandatoryFieldsValidated, fieldLabel)) {
            this.mandatoryFieldsValidated[fieldLabel] = this.mandatoryFieldsValidated[fieldLabel] && isChecked
          } else {
            this.mandatoryFieldsValidated[fieldLabel] = isChecked
          }

          if (!isChecked) {
            this.validationError = true
            f.errorMessages.push(this.$t('Required'))
          }
        }
      }
    },
    applySchemaBasedRequired() {
      const groupFirstInstanceMarked = {}
      
      for (const s of this.form.sections) {
        if (!s.fields) continue
        
        for (const f of s.fields) {
          if (f.mandatory === undefined && f.groupMandatory === undefined) {
            continue
          }
          
          if (f.mandatory === true) {
            f.required = true
          }
          
          if (f.groupMandatory === true && f.group) {
            const groupKey = f.group
            
            if (!groupFirstInstanceMarked[groupKey]) {
              f.required = true
              groupFirstInstanceMarked[groupKey] = true
            } else {
              f.required = false
            }
          }
        }
      }
    },
    applyAsterisksToLabels() {
      for (const s of this.form.sections) {
        if (!s.fields) continue
        
        for (const f of s.fields) {
          if (f.required === true) {
            if (f.component === 'p-title' && f.titleLabel) {
              f.titleLabel = this.addAsterixIfNotPresent(f.titleLabel)
            }
            if (f.component === 'p-text-field' && f.label) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
            if (f.component === 'p-keyword' && f.label) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
            if (f.component === 'p-select' && f.label) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
            if (f.component === 'p-file' && f.label) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
            if ((f.component === 'p-entity') || (f.component === 'p-entity-extended')) {
              if (f.label) f.label = this.addAsterixIfNotPresent(f.label)
              if (f.roleLabel) f.roleLabel = this.addAsterixIfNotPresent(f.roleLabel)
              if (f.firstnameLabel) f.firstnameLabel = this.addAsterixIfNotPresent(f.firstnameLabel)
              if (f.lastnameLabel) f.lastnameLabel = this.addAsterixIfNotPresent(f.lastnameLabel)
              if (f.component === 'p-entity-extended') {
                if (!f.organizationSelectLabel) f.organizationSelectLabel = 'Please choose'
                f.organizationSelectLabel = this.addAsterixIfNotPresent(f.organizationSelectLabel)
                if (!f.rorSearchLabel) f.rorSearchLabel = 'ROR Search'
                f.rorSearchLabel = this.addAsterixIfNotPresent(f.rorSearchLabel)
                if (!f.organizationTextLabel) f.organizationTextLabel = 'Organization'
                f.organizationTextLabel = this.addAsterixIfNotPresent(f.organizationTextLabel)
              }
            }
          }
        }
      }
    },
    markMandatoryWithOefosAndAssoc() {
      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.predicate === 'edm:hasType') {
            f.label = f.label = this.addAsterixIfNotPresent(f.label)
          }
          const hasSchemaMetadata = f.mandatory === true || f.groupMandatory === true
          
          if (f.component === 'p-title' && !hasSchemaMetadata) {
            f.titleLabel = f.titleLabel ? this.addAsterixIfNotPresent(f.titleLabel) : this.addAsterixIfNotPresent(f.type)
          }
          if ((f.predicate === 'bf:note') && (f.type === 'bf:Note') && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.component === 'p-keyword' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.component === 'p-subject-oefos') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.component === 'p-association') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended')) {
            if (!hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
              f.roleLabel = this.addAsterixIfNotPresent(f.roleLabel)
              f.firstnameLabel = this.addAsterixIfNotPresent(f.firstnameLabel)
              f.lastnameLabel = this.addAsterixIfNotPresent(f.lastnameLabel)
            }
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights' && !hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
          }
          if (f.component === 'p-file' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
        }
      }
      this.applySchemaBasedRequired()
      this.applyAsterisksToLabels()
    },
    markMandatoryWithoutKeywords() {
      this.markMandatoryWithoutKeywordsFields(true)
    },
    markMandatoryWithoutKeywordsAndDescription() {
      this.markMandatoryWithoutKeywordsFields(false)
    },
    markMandatoryWithoutKeywordsFields(requireDescription) {
      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.predicate === 'edm:hasType') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          // Skip label mutations for fields with schema metadata (components handle * display via required prop)
          const hasSchemaMetadata = f.mandatory === true || f.groupMandatory === true
          
          if (f.component === 'p-title' && !hasSchemaMetadata) {
            f.titleLabel = f.titleLabel ? this.addAsterixIfNotPresent(f.titleLabel) : this.addAsterixIfNotPresent(f.type)
          }
          if (requireDescription && (f.predicate === 'bf:note') && (f.type === 'bf:Note') && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (!requireDescription && (f.predicate === 'bf:note') && (f.type === 'bf:Note')) {
            f.required = false
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended')) {
            // Only mutate labels if field doesn't have schema metadata
            if (!hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
              f.roleLabel = this.addAsterixIfNotPresent(f.roleLabel)
              f.firstnameLabel = this.addAsterixIfNotPresent(f.firstnameLabel)
              f.lastnameLabel = this.addAsterixIfNotPresent(f.lastnameLabel)
            }
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights' && !hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
          }
          if (f.component === 'p-file' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
        }
      }
      // Apply schema-based required flags
      this.applySchemaBasedRequired()
      if (!requireDescription) {
        for (const s of this.form.sections) {
          for (const f of s.fields) {
            if ((f.predicate === 'bf:note') && (f.type === 'bf:Note')) {
              f.required = false
            }
          }
        }
      }
      // Apply asterisks to labels based on required prop (centralized)
      this.applyAsterisksToLabels()
    },
    markMandatoryWithoutKeywordsWithAbstract() {
      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.predicate === 'edm:hasType') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          // Skip label mutations for fields with schema metadata (components handle * display via required prop)
          const hasSchemaMetadata = f.mandatory === true || f.groupMandatory === true
          
          if (f.component === 'p-title' && !hasSchemaMetadata) {
            f.titleLabel = f.titleLabel ? this.addAsterixIfNotPresent(f.titleLabel) : this.addAsterixIfNotPresent(f.type)
          }
          if ((f.predicate === 'bf:note') && (f.type === 'bf:Summary') && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended')) {
            // Only mutate labels if field doesn't have schema metadata
            if (!hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
              f.roleLabel = this.addAsterixIfNotPresent(f.roleLabel)
              f.firstnameLabel = this.addAsterixIfNotPresent(f.firstnameLabel)
              f.lastnameLabel = this.addAsterixIfNotPresent(f.lastnameLabel)
            }
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights' && !hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
          }
          if (f.component === 'p-file' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
        }
      }
      // Apply schema-based required flags
      this.applySchemaBasedRequired()
      // Apply asterisks to labels based on required prop (centralized)
      this.applyAsterisksToLabels()
    },
    markMandatory() {
      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.predicate === 'edm:hasType') {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          // Skip label mutations for fields with schema metadata (components handle * display via required prop)
          const hasSchemaMetadata = f.mandatory === true || f.groupMandatory === true
          
          if (f.component === 'p-title' && !hasSchemaMetadata) {
            f.titleLabel = f.titleLabel ? this.addAsterixIfNotPresent(f.titleLabel) : this.addAsterixIfNotPresent(f.type)
          }
          if ((f.predicate === 'bf:note') && (f.type === 'bf:Note') && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if (f.component === 'p-keyword' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended')) {
            // Only mutate labels if field doesn't have schema metadata
            if (!hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
              f.roleLabel = this.addAsterixIfNotPresent(f.roleLabel)
              f.firstnameLabel = this.addAsterixIfNotPresent(f.firstnameLabel)
              f.lastnameLabel = this.addAsterixIfNotPresent(f.lastnameLabel)
            }
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights' && !hasSchemaMetadata) {
              f.label = this.addAsterixIfNotPresent(f.label)
            }
          }
          if (f.component === 'p-file' && !hasSchemaMetadata) {
            f.label = this.addAsterixIfNotPresent(f.label)
          }
        }
      }
      // Apply schema-based required flags
      this.applySchemaBasedRequired()
      // Apply asterisks to labels based on required prop (centralized)
      this.applyAsterisksToLabels()
    },
    validationWithOefosAndAssoc(targetpid) {
      this.validationError = false
      this.mandatoryFieldsFound = {
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [ASSOCIATION_FIELD_NAME]: false,
        [OEFOS_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      this.mandatoryFieldsValidated = {
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [ASSOCIATION_FIELD_NAME]: false,
        [OEFOS_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      let resourceType = null
      let hasReadonlyOefos = false
      for (const s of this.form.sections) {
        if (!s.fields) continue
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            console.log('resourceType ' + f['skos:prefLabel'][0]['@value'])
            resourceType = f.value
          }
          if (f.component === 'p-vocab-ext-readonly') {
            if (f['skos:exactMatch']) {
              for (let v of f['skos:exactMatch']) {
                if (v.startsWith('oefos2012')) {
                  hasReadonlyOefos = true
                }
              }
            }
          }
        }
      }
      switch (resourceType) {
        case 'https://pid.phaidra.org/vocabulary/8MY0-BQDQ':
          // container
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ':
          // collection
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OEFOS_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/T8GH-F4V8':
          // link/resource - uses resourcelink instead of file
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          break
      }
      if (targetpid) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }

      // Check for resourcelink section (for Link resource type)
      for (const s of this.form.sections) {
        if (s.type === 'resourcelink') {
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          if (s.resourcelink && s.resourcelink.length > 0) {
            this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          }
        }
      }

      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          console.log('checking p[' + f.predicate + '] c[' + f.component + ']') 
          if (f.predicate === 'dcterms:type') {
            this.mandatoryFieldsFound[RESOURCE_TYPE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[RESOURCE_TYPE_FIELD_NAME] = true
            }
          }
          if (f.predicate === 'edm:hasType') {
            this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
            if (Object.prototype.hasOwnProperty.call(f, 'selectedTerms')) {
              if (f.selectedTerms.length > 0) {
                this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
              }
            } 
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-title') {
            this.mandatoryFieldsFound[TITLE_FIELD_NAME] = true
            f.titleErrorMessages = []
            if (f.title.length > 0) {
              this.mandatoryFieldsValidated[TITLE_FIELD_NAME] = true
            }
          }
          if ((f.predicate === 'bf:note') && ((f.type === 'bf:Note') || (f.type === 'bf:Summary'))) {
            this.mandatoryFieldsFound[DESCRIPTION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[DESCRIPTION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-keyword') {
            this.mandatoryFieldsFound[KEYWORDS_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[KEYWORDS_FIELD_NAME] = true
            }
            this.validateKeywordField(f)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended') || (f.component === 'p-entity-fixedrole-person')) {
            this.checkEntityField(f)
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights') {
              this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
              if (f.value?.length > 0) {
                this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
              }
            }
          }
          if (resourceType !== 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ') {
            if (f.component === 'p-subject-oefos') {
              this.mandatoryFieldsFound[OEFOS_FIELD_NAME] = true
              if (hasReadonlyOefos) {
                this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
              } else {
                if (f.value?.length > 0) {
                  this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
                }
              }
            }
          }
          if (f.component === 'p-association') {
            this.mandatoryFieldsFound[ASSOCIATION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[ASSOCIATION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-file') {
            if (this.deferredUpload) {
              continue
            }
            f.fileErrorMessages = []
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] mimetype[' + f.mimetype + '] file[' + f.file + ']')
            console.log(f.file)
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.file) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
            if (this.allowedMimetypes[resourceType]) {
              if (!this.allowedMimetypes[resourceType].includes(f.mimetype)) {
                console.error('wrong file format')
                f.mimetypeErrorMessages.push(this.$t('This file type is not supported for the chosen resource type.'))
                f.fileErrorMessages.push(this.$t('Wrong file format.'))
                this.validationError = true
              }
            } else {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
          if ((f.component === 'p-filename-readonly') || f.component === 'p-filename') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
        }
      }

      this.validateRequiredNoteCheckboxes()

      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          this.validationError = true
          console.error('field ' + field + ' not found')
        }
      }

      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          this.validationError = true
          console.error('field ' + field + ' incomplete')
        }
      }
   
      if (this.validationError) {
        vuetifyGoTo(0)
      }
      console.log('validation error ' + this.validationError)
      return !this.validationError
    },
    validationWithOefos(targetpid) {
      this.validationError = false
      this.mandatoryFieldsFound = {
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [OEFOS_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      this.mandatoryFieldsValidated = {
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [OEFOS_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      let resourceType = null
      let hasReadonlyOefos = false
      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            console.log('resourceType ' + f['skos:prefLabel'][0]['@value'])
            resourceType = f.value
          }
          if (f.component === 'p-vocab-ext-readonly') {
            if (f['skos:exactMatch']) {
              for (let v of f['skos:exactMatch']) {
                if (v.startsWith('oefos2012')) {
                  hasReadonlyOefos = true
                }
              }
            }
          }
        }
      }
      switch (resourceType) {
        case 'https://pid.phaidra.org/vocabulary/8MY0-BQDQ':
          // container
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ':
          // collection
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OEFOS_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/T8GH-F4V8':
          // link/resource - uses resourcelink instead of file
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          break
      }
      if (targetpid) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }

      // Check for resourcelink section (for Link resource type)
      for (const s of this.form.sections) {
        if (s.type === 'resourcelink') {
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          if (s.resourcelink && s.resourcelink.length > 0) {
            this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          }
        }
      }

      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          console.log('checking p[' + f.predicate + '] c[' + f.component + ']') 
          if (f.predicate === 'dcterms:type') {
            this.mandatoryFieldsFound[RESOURCE_TYPE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[RESOURCE_TYPE_FIELD_NAME] = true
            }
          }
          if (f.predicate === 'edm:hasType') {
            this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
            if (Object.prototype.hasOwnProperty.call(f, 'selectedTerms')) {
              if (f.selectedTerms.length > 0) {
                this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
              }
            } 
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-title') {
            this.mandatoryFieldsFound[TITLE_FIELD_NAME] = true
            f.titleErrorMessages = []
            if (f.title.length > 0) {
              this.mandatoryFieldsValidated[TITLE_FIELD_NAME] = true
            }
          }
          if ((f.predicate === 'bf:note') && ((f.type === 'bf:Note') || (f.type === 'bf:Summary'))) {
            this.mandatoryFieldsFound[DESCRIPTION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[DESCRIPTION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-keyword') {
            this.mandatoryFieldsFound[KEYWORDS_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[KEYWORDS_FIELD_NAME] = true
            }
            this.validateKeywordField(f)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended') || (f.component === 'p-entity-fixedrole-person')) {
            this.checkEntityField(f)
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights') {
              this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
              if (f.value?.length > 0) {
                this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
              }
            }
          }
          if (resourceType !== 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ') {
            if (f.component === 'p-subject-oefos') {
              this.mandatoryFieldsFound[OEFOS_FIELD_NAME] = true
              if (hasReadonlyOefos) {
                this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
              } else {
                if (f.value?.length > 0) {
                  this.mandatoryFieldsValidated[OEFOS_FIELD_NAME] = true
                }
              }
            }
          }
          if (f.component === 'p-file') {
            if (this.deferredUpload) {
              continue
            }
            f.fileErrorMessages = []
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] mimetype[' + f.mimetype + '] file[' + f.file + ']')
            console.log(f.file)
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.file) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
            if (this.allowedMimetypes[resourceType]) {
              if (!this.allowedMimetypes[resourceType].includes(f.mimetype)) {
                console.error('wrong file format')
                f.mimetypeErrorMessages.push(this.$t('This file type is not supported for the chosen resource type.'))
                f.fileErrorMessages.push(this.$t('Wrong file format.'))
                this.validationError = true
              }
            } else {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
          if ((f.component === 'p-filename-readonly') || f.component === 'p-filename') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
        }
      }

      this.validateRequiredNoteCheckboxes()

      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          this.validationError = true
          console.error('field ' + field + ' not found')
        }
      }

      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          this.validationError = true
          console.error('field ' + field + ' incomplete')
        }
      }
   
      if (this.validationError) {
        vuetifyGoTo(0)
      }
      console.log('validation error ' + this.validationError)
      return !this.validationError
    },
    fieldsAreMissing() {
      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          return true
        }
      }
      return false
    },
    fieldsNotValidated() {
      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          return true
        }
      }
      return false
    },
    validationThesis(targetpid) {
      let hasAut = false
      let hasAdvisor = false
      this.validationError = false
      this.fieldsMissing = []
      this.mandatoryFieldsFound = {
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      this.mandatoryFieldsValidated = {
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        'Author': false,
        'Advisor': false,
        [LICENSE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      let resourceType = null
      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            resourceType = f.value
            console.log('resourceType ' + f['skos:prefLabel'][0]['@value'])
          }
        }
      }
      switch (resourceType) {
        case 'https://pid.phaidra.org/vocabulary/8MY0-BQDQ':
          // container
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ':
          // collection
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/T8GH-F4V8':
          // resource
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          break
      }
      if (targetpid) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }

      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[RESOURCE_TYPE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[RESOURCE_TYPE_FIELD_NAME] = true
            }
          }
          if (f.predicate === 'edm:hasType') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + '] selterms[' + f.selectedTerms?.length + ']') 
            this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
            if (Object.prototype.hasOwnProperty.call(f, 'selectedTerms')) {
              if (f.selectedTerms.length > 0) {
                this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
              }
            } 
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-title') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] title[' + f.title + ']') 
            this.mandatoryFieldsFound[TITLE_FIELD_NAME] = true
            f.titleErrorMessages = []
            if (f.title.length > 0) {
              this.mandatoryFieldsValidated[TITLE_FIELD_NAME] = true
            }
          }
          if ((f.predicate === 'bf:note') && ((f.type === 'bf:Note') || (f.type === 'bf:Summary'))) {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[DESCRIPTION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[DESCRIPTION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-keyword') {
            this.validateKeywordField(f)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended') || (f.component === 'p-entity-fixedrole-person')) {
            this.checkEntityField(f, {
              onAuthor: () => {
                hasAut = true
                this.mandatoryFieldsValidated['Author'] = true
              },
              onAdvisor: () => {
                hasAdvisor = true
                this.mandatoryFieldsValidated['Advisor'] = true
              }
            })
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights') {
              console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
              this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
              if (f.value?.length > 0) {
                this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
              }
            }
          }
          if (f.component === 'p-file') {
            if (this.deferredUpload) {
              continue
            }
            f.fileErrorMessages = []
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] mimetype[' + f.mimetype + '] file[' + f.file + ']')
            console.log(f.file)
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.file) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
            if (this.allowedMimetypes[resourceType]) {
              if (!this.allowedMimetypes[resourceType].includes(f.mimetype)) {
                console.error('wrong file format')
                f.mimetypeErrorMessages.push(this.$t('This file type is not supported for the chosen resource type.'))
                f.fileErrorMessages.push(this.$t('Wrong file format.'))
                this.validationError = true
              }
            } else {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
          if ((f.component === 'p-filename-readonly') || f.component === 'p-filename') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
        }
      }

      this.validateRequiredNoteCheckboxes()

      if (!hasAut || !hasAdvisor) {
        this.validationError = true
        console.error('Author or advisor missing')
      }

      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          this.validationError = true
          console.error('field ' + field + ' not found')
        }
      }

      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          this.validationError = true
          console.error('field ' + field + ' incomplete')
        }
      }
   
      if (this.validationError) {
        vuetifyGoTo(0)
      }
      console.log('validation error ' + this.validationError)
      return !this.validationError
    },
    validationWithoutKeywords(targetpid) {
      return this.validateWithoutKeywords(targetpid, true)
    },
    validationWithoutKeywordsAndDescription(targetpid) {
      return this.validateWithoutKeywords(targetpid, false)
    },
    validateWithoutKeywords(targetpid, requireDescription) {
      this.validationError = false
      this.fieldsMissing = []
      this.mandatoryFieldsFound = {
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      this.mandatoryFieldsValidated = {
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      if (!requireDescription) {
        delete this.mandatoryFieldsFound.Description
        delete this.mandatoryFieldsValidated.Description
      }
      let resourceType = null
      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            resourceType = f.value
            console.log('resourceType ' + f['skos:prefLabel'][0]['@value'])
          }
        }
      }
      switch (resourceType) {
        case 'https://pid.phaidra.org/vocabulary/8MY0-BQDQ':
          // container
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[KEYWORDS_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[KEYWORDS_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ':
          // collection
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/T8GH-F4V8':
          // resource
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          break
      }
      if (targetpid) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }

      for (const s of this.form.sections) {
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[RESOURCE_TYPE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[RESOURCE_TYPE_FIELD_NAME] = true
            }
          }
          if (f.predicate === 'edm:hasType') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + '] selterms[' + f.selectedTerms?.length + ']') 
            this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
            if (Object.prototype.hasOwnProperty.call(f, 'selectedTerms')) {
              if (f.selectedTerms.length > 0) {
                this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
              }
            } 
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-title') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] title[' + f.title + ']') 
            this.mandatoryFieldsFound[TITLE_FIELD_NAME] = true
            f.titleErrorMessages = []
            if (f.title.length > 0) {
              this.mandatoryFieldsValidated[TITLE_FIELD_NAME] = true
            }
          }
          if (requireDescription && (f.predicate === 'bf:note') && ((f.type === 'bf:Note') || (f.type === 'bf:Summary'))) {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[DESCRIPTION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[DESCRIPTION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-keyword') {
            this.validateKeywordField(f)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended') || (f.component === 'p-entity-fixedrole-person')) {
            this.checkEntityField(f)
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights') {
              console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
              this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
              if (f.value?.length > 0) {
                this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
              }
            }
          }
          if (f.component === 'p-file') {
            if (this.deferredUpload) {
              continue
            }
            f.fileErrorMessages = []
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] mimetype[' + f.mimetype + '] file[' + f.file + ']')
            console.log(f.file)
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.file) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
            if (this.allowedMimetypes[resourceType]) {
              if (!this.allowedMimetypes[resourceType].includes(f.mimetype)) {
                console.error('wrong file format')
                f.mimetypeErrorMessages.push(this.$t('This file type is not supported for the chosen resource type.'))
                f.fileErrorMessages.push(this.$t('Wrong file format.'))
                this.validationError = true
              }
            } else {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
          if ((f.component === 'p-filename-readonly') || f.component === 'p-filename') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
        }
      }

      this.validateRequiredNoteCheckboxes()

      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          this.validationError = true
          console.error('field ' + field + ' not found')
        }
      }

      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          this.validationError = true
          console.error('field ' + field + ' incomplete')
        }
      }
   
      if (this.validationError) {
        vuetifyGoTo(0)
      }
      console.log('validation error ' + this.validationError)
      return !this.validationError
    },
    defaultValidation(targetpid) {
      this.validationError = false
      this.fieldsMissing = []
      this.mandatoryFieldsFound = {
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      this.mandatoryFieldsValidated = {
        [RESOURCE_TYPE_FIELD_NAME]: false,
        [OBJECT_TYPE_FIELD_NAME]: false,
        [TITLE_FIELD_NAME]: false,
        [DESCRIPTION_FIELD_NAME]: false,
        [KEYWORDS_FIELD_NAME]: false,
        [ROLE_FIELD_NAME]: false,
        [LICENSE_FIELD_NAME]: false,
        [FILE_FIELD_NAME]: false
      }
      let resourceType = null
      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            resourceType = f.value
            console.log('resourceType ' + f['skos:prefLabel'][0]['@value'])
          }
        }
      }
      switch (resourceType) {
        case 'https://pid.phaidra.org/vocabulary/8MY0-BQDQ':
          // container
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/GXS7-ENXJ':
          // collection
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
          break
        case 'https://pid.phaidra.org/vocabulary/T8GH-F4V8':
          // resource
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          break
      }
      if (targetpid) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }
      if (this.deferredUpload) {
        this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
        this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
      }
      for (const s of this.form.sections) {
        if (s.type === 'resourcelink') {
          this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
          if (s.resourcelink && s.resourcelink.length > 0) {
            this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
          }
        }
      }
      
      for (const s of this.form.sections) {
        if (!s.fields) continue // Skip sections without fields (like resourcelink)
        for (const f of s.fields) {
          if (f.predicate === 'dcterms:type') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[RESOURCE_TYPE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[RESOURCE_TYPE_FIELD_NAME] = true
            }
          }
          if (f.predicate === 'edm:hasType') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + '] selterms[' + f.selectedTerms?.length + ']') 
            this.mandatoryFieldsFound[OBJECT_TYPE_FIELD_NAME] = true
            if (Object.prototype.hasOwnProperty.call(f, 'selectedTerms')) {
              if (f.selectedTerms.length > 0) {
                this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
              }
            } 
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[OBJECT_TYPE_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-title') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] title[' + f.title + ']') 
            this.mandatoryFieldsFound[TITLE_FIELD_NAME] = true
            f.titleErrorMessages = []
            if (f.title.length > 0) {
              this.mandatoryFieldsValidated[TITLE_FIELD_NAME] = true
            }
          }
          if ((f.predicate === 'bf:note') && ((f.type === 'bf:Note') || (f.type === 'bf:Summary'))) {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[DESCRIPTION_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[DESCRIPTION_FIELD_NAME] = true
            }
          }
          if (f.component === 'p-keyword') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']') 
            this.mandatoryFieldsFound[KEYWORDS_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[KEYWORDS_FIELD_NAME] = true
            }
            this.validateKeywordField(f)
          }
          if ((f.component === 'p-entity') || (f.component === 'p-entity-extended') || (f.component === 'p-entity-fixedrole-person')) {
            this.checkEntityField(f)
          }
          if (f.component === 'p-select') {
            if (f.predicate === 'edm:rights') {
              console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
              this.mandatoryFieldsFound[LICENSE_FIELD_NAME] = true
              if (f.value?.length > 0) {
                this.mandatoryFieldsValidated[LICENSE_FIELD_NAME] = true
              }
            }
          }
          if (f.component === 'p-file') {
            if (this.deferredUpload) {
              continue
            }
            f.fileErrorMessages = []
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] mimetype[' + f.mimetype + '] file[' + f.file + ']')
            console.log(f.file)
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.file) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
            if (this.allowedMimetypes[resourceType]) {
              if (!this.allowedMimetypes[resourceType].includes(f.mimetype)) {
                console.error('wrong file format')
                f.mimetypeErrorMessages.push(this.$t('This file type is not supported for the chosen resource type.'))
                f.fileErrorMessages.push(this.$t('Wrong file format.'))
                this.validationError = true
              }
            } else {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
          if ((f.component === 'p-filename-readonly') || f.component === 'p-filename') {
            console.log('checking p[' + f.predicate + '] c[' + f.component + '] v[' + f.value + ']')
            this.mandatoryFieldsFound[FILE_FIELD_NAME] = true
            if (f.value?.length > 0) {
              this.mandatoryFieldsValidated[FILE_FIELD_NAME] = true
            }
          }
        }
      }

      this.validateRequiredNoteCheckboxes()

      for (const field in this.mandatoryFieldsFound) {
        if (!this.mandatoryFieldsFound[field]) {
          this.validationError = true
          console.error('field ' + field + ' not found')
        }
      }

      for (const field in this.mandatoryFieldsValidated) {
        if (!this.mandatoryFieldsValidated[field]) {
          this.validationError = true
          console.error('field ' + field + ' incomplete')
        }
      }
   
      if (this.validationError) {
        vuetifyGoTo(0)
      }
      console.log('validation error ' + this.validationError)
      return !this.validationError
    }
  }
}
