
import { BrowserRouter, Switch, Route } from "react-router-dom";
import ProductDetailPage from "./pages/ProductDetailPage";
import Header from "./layout/Header";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ContactPage from "./pages/ContactPage";

import PageContent from "./layout/PageContent";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />

        <PageContent>
          <Switch>
            <Route exact path="/" component={HomePage} />
            <Route exact path="/shop" component={ShopPage} />
            <Route exact path="/product/:id" component={ProductDetailPage} />
            <Route exact path="/contact" component={ContactPage} />
          </Switch>
        </PageContent>
      </div>
    </BrowserRouter>
  );
}

export default App;
