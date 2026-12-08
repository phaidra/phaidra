const ALL_RIGHTS_RESERVED = 'http://rightsstatements.org/vocab/InC/1.0/'
const PRESENTATION_KEYS = new Set(['skos:prefLabel', 'rdfs:label', 'skos:definition'])

function comparable (value) {
  if (Array.isArray(value)) {
    return value.map(comparable).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
  }
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .filter(key => !PRESENTATION_KEYS.has(key))
      .sort()
      .reduce((result, key) => {
        result[key] = comparable(value[key])
        return result
      }, {})
  }
  return value
}

function valuesEqual (left, right) {
  return JSON.stringify(comparable(left)) === JSON.stringify(comparable(right))
}

function containsValue (values, candidate) {
  return values.some(value => valuesEqual(value, candidate))
}

function isAllRightsReserved (value) {
  if (value === ALL_RIGHTS_RESERVED) return true
  if (!value || typeof value !== 'object') return false
  return Object.values(value).some(isAllRightsReserved)
}

export function applyBulkMetadataChanges (metadata, removeMetadata, addMetadata, { isAdmin = false } = {}) {
  const updated = JSON.parse(JSON.stringify(metadata))
  const predicates = new Set([...Object.keys(removeMetadata), ...Object.keys(addMetadata)])
  let changes = 0
  let blockedLicense = false

  for (const predicate of predicates) {
    const existing = Array.isArray(updated[predicate]) ? updated[predicate] : []
    const removeValues = Array.isArray(removeMetadata[predicate]) ? removeMetadata[predicate] : []
    const addValues = Array.isArray(addMetadata[predicate]) ? addMetadata[predicate] : []

    if (predicate === 'edm:rights' && !isAdmin) {
      const currentIsAllRightsReserved = existing.some(isAllRightsReserved)
      if (!currentIsAllRightsReserved) {
        blockedLicense = true
        continue
      }
    }

    let next = [...existing]
    if (removeValues.length && addValues.length) {
      const oldValueFound = removeValues.some(candidate => containsValue(existing, candidate))
      if (!oldValueFound) continue
      const filtered = next.filter(value => !removeValues.some(candidate => valuesEqual(value, candidate)))
      changes += next.length - filtered.length
      next = filtered
      for (const value of addValues) {
        if (!containsValue(next, value)) {
          next.push(value)
          changes++
        }
      }
    } else if (removeValues.length) {
      const filtered = next.filter(value => !removeValues.some(candidate => valuesEqual(value, candidate)))
      changes += next.length - filtered.length
      next = filtered
    } else {
      for (const value of addValues) {
        if (!containsValue(next, value)) {
          next.push(value)
          changes++
        }
      }
    }

    if (next.length) updated[predicate] = next
    else delete updated[predicate]
  }

  return { metadata: updated, changed: changes > 0, changes, blockedLicense }
}

export { ALL_RIGHTS_RESERVED }
