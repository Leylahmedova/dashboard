
export const setSearch = (value: string) => ({
  type: 'SET_SEARCH',
  payload: value,
});

export const setSort = (value: string) => ({
  type: 'SET_SORT',
  payload: value,
});

export const setDate = (value: string | null) => ({
  type: 'SET_DATE',
  payload: value,
});

export const resetFilters = () => ({ type: 'RESET_FILTERS' });
