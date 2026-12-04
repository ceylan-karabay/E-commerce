
import {
  legacy_createStore as createStore,
  applyMiddleware,
} from "redux";

import { thunk } from "redux-thunk";
import { createLogger } from "redux-logger";
import rootReducer from "./reducers/rootReducer";

// localStorage'dan kayıtlı sepeti al
let savedCart = [];

try {
  const storedCart = localStorage.getItem("cart");
  savedCart = storedCart ? JSON.parse(storedCart) : [];

  if (!Array.isArray(savedCart)) {
    savedCart = [];
  }
} catch (error) {
  console.error("Kayıtlı sepet okunamadı:", error);
  savedCart = [];
}

// Redux başlangıç state'i
const preloadedState = {
  shoppingCart: {
    cart: savedCart,
    payment: {},
    address: {},
  },
};

const logger = createLogger();

export const store = createStore(
  rootReducer,
  preloadedState,
  applyMiddleware(thunk, logger)
);

// Redux değiştikçe sepeti localStorage'a kaydet
store.subscribe(() => {
  const cart = store.getState().shoppingCart.cart;

  localStorage.setItem("cart", JSON.stringify(cart));
});
