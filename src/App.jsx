import { BrowserRouter, Switch, Route } from "react-router-dom";

import Header from "./layout/Header";
import HomePage from "./pages/HomePage";
import PageContent from "./layout/PageContent";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />

        <PageContent>
          <Switch>
            <Route exact path="/" component={HomePage} />
          </Switch>
        </PageContent>
      </div>
    </BrowserRouter>
  );
}

export default App;