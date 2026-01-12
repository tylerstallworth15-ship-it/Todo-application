import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";
import { AppProvider } from "./contexts/AppProviders";
import "./styles/global.css";

ReactDom.createRoot(document.getElementaryById("root")).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>
);