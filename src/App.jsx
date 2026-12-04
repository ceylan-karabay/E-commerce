
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Switch, Route } from "react-router-dom";

import { fetchCategories } from "./redux/actions/categoryThunks";

import ProductDetailPage from "./pages/ProductDetailPage";
import Header from "./layout/Header";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ContactPage from "./pages/ContactPage";
import TeamPage from "./pages/TeamPage";
import PageContent from "./layout/PageContent";
import AboutUsPage from "./pages/AboutUsPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ShoppingCartPage from "./pages/ShoppingCartPage";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateOrderPage from "./pages/CreateOrderPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OrderDetailPage from "./pages/OrderDetailPage";
import PreviousOrdersPage from "./pages/PreviousOrdersPage";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    
  <div className="min-h-screen">
    <ToastContainer
      position="top-right"
      autoClose={5000}
      theme="colored"
    />

    <Header />

      <PageContent>
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route exact path="/shop" component={ShopPage} />

          <Route
            exact
            path="/shop/:gender/:categoryName/:categoryId"
            component={ShopPage}
          />

          <Route
            exact
            path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId"
            component={ProductDetailPage}
          />

          <Route exact path="/product/:id" component={ProductDetailPage} />
          <Route exact path="/contact" component={ContactPage} />
          <Route exact path="/team" component={TeamPage} />
          <Route exact path="/about" component={AboutUsPage} />
          <Route exact path="/signup" component={SignUpPage} />
          <Route exact path="/login" component={LoginPage} />
          <Route exact path="/cart" component={ShoppingCartPage} />
          <Route exact path="/order-detail/:id" component={OrderDetailPage}/>
          

          <ProtectedRoute
            exact
            path="/create-order"
            component={CreateOrderPage}
          />

        <ProtectedRoute
          exact
          path="/previous-orders"
          component={PreviousOrdersPage}
        />
        </Switch>
      </PageContent>
    </div>
  );
}

export default App;
