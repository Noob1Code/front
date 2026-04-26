import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./pages/router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n/local";

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;