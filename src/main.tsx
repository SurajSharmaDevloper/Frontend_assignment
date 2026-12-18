import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { WorkProvider } from "./context/WorkContext";

import "./styles/variables.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <WorkProvider>
          <App />
        </WorkProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
