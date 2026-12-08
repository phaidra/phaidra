function normalizeRule (rule) {
  if (rule && typeof rule === 'object') {
    return {
      value: String(rule.value ?? ''),
      expires: rule.expires ? new Date(rule.expires).toISOString() : null
    }
  }
  return { value: String(rule), expires: null }
}

function rulesEqual (left, right) {
  const normalizedLeft = normalizeRule(left)
  const normalizedRight = normalizeRule(right)
  return normalizedLeft.value === normalizedRight.value && normalizedLeft.expires === normalizedRight.expires
}

function containsRule (rules, candidate) {
  return rules.some(rule => rulesEqual(rule, candidate))
}

export function applyBulkRightsChanges (rights, removeRights, addRights) {
  const updated = JSON.parse(JSON.stringify(rights || {}))
  const types = new Set([...Object.keys(removeRights || {}), ...Object.keys(addRights || {})])
  let changes = 0

  for (const type of types) {
    const existing = Array.isArray(updated[type]) ? updated[type] : []
    const removeRules = Array.isArray(removeRights?.[type]) ? removeRights[type] : []
    const addRules = Array.isArray(addRights?.[type]) ? addRights[type] : []
    let next = [...existing]

    if (removeRules.length && addRules.length) {
      if (!removeRules.some(candidate => containsRule(existing, candidate))) continue
      const filtered = next.filter(rule => !removeRules.some(candidate => rulesEqual(rule, candidate)))
      changes += next.length - filtered.length
      next = filtered
      for (const rule of addRules) {
        if (!containsRule(next, rule)) {
          next.push(rule)
          changes++
        }
      }
    } else if (removeRules.length) {
      const filtered = next.filter(rule => !removeRules.some(candidate => rulesEqual(rule, candidate)))
      changes += next.length - filtered.length
      next = filtered
    } else {
      for (const rule of addRules) {
        if (!containsRule(next, rule)) {
          next.push(rule)
          changes++
        }
      }
    }

    if (next.length) updated[type] = next
    else delete updated[type]
  }

  return { rights: updated, changed: changes > 0, changes }
}

export { normalizeRule, rulesEqual }
