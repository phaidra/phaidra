export const DEFAULT_SEARCH_SELECTION_LIMIT = 100

export function resolveSearchSelectionLimit (instanceconfig) {
  const limit = Number(instanceconfig?.searchSelectionLimit)
  return Number.isInteger(limit) && limit > 0 ? limit : DEFAULT_SEARCH_SELECTION_LIMIT
}
