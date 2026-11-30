export const setCategories = (categories) => ({
  type: "SET_CATEGORIES",
  payload: categories,
});

export const setProductList = (productList) => ({
  type: "SET_PRODUCT_LIST",
  payload: productList,
});

export const setTotal = (total) => ({
  type: "SET_TOTAL",
  payload: total,
});

export const setFetchState = (fetchState) => ({
  type: "SET_FETCH_STATE",
  payload: fetchState,
});

export const setLimit = (limit) => ({
  type: "SET_LIMIT",
  payload: limit,
});

export const setOffset = (offset) => ({
  type: "SET_OFFSET",
  payload: offset,
});

export const setFilter = (filter) => ({
  type: "SET_FILTER",
  payload: filter,
});

export const setSort = (sort) => ({
  type: "SET_SORT",
  payload: sort,
});

export const setProductDetail = (productDetail) => ({
  type: "SET_PRODUCT_DETAIL",
  payload: productDetail,
});

export const setProductDetailFetchState = (fetchState) => ({
  type: "SET_PRODUCT_DETAIL_FETCH_STATE",
  payload: fetchState,
});