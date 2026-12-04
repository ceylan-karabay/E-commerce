export const setUser = (user) => ({
  type: "SET_USER",
  payload: user,
});

export const clearUser = () => ({
  type: "SET_USER",
  payload: {},
});

export const setRoles = (roles) => ({
  type: "SET_ROLES",
  payload: roles,
});

export const setTheme = (theme) => ({
  type: "SET_THEME",
  payload: theme,
});

export const setLanguage = (language) => ({
  type: "SET_LANGUAGE",
  payload: language,
});

export const setAddressList = (addressList) => ({
  type: "SET_ADDRESS_LIST",
  payload: addressList,
});

export const setCreditCards = (creditCards) => ({
  type: "SET_CREDIT_CARDS",
  payload: creditCards,
});