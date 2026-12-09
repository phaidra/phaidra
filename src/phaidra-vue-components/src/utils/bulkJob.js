export const BULK_METADATA_STORAGE_KEY = 'phaidraBulkMetadataJob'
export const BULK_RIGHTS_STORAGE_KEY = 'phaidraBulkRightsJob'

export function loadBulkJob (storage, key = BULK_METADATA_STORAGE_KEY) {
  const serialized = storage?.getItem(key)
  if (!serialized) return null
  return JSON.parse(serialized)
}

export function saveBulkJob (storage, state, key = BULK_METADATA_STORAGE_KEY) {
  storage?.setItem(key, JSON.stringify(state))
}

export function clearBulkJob (storage, key = BULK_METADATA_STORAGE_KEY) {
  storage?.removeItem(key)
}

export function createBulkJobItems (objects) {
  return objects.map(object => ({
    pid: object.pid,
    title: object.title || '',
    owner: object.owner || '',
    cmodel: object.cmodel || '',
    status: 'pending',
    message: ''
  }))
}
