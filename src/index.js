import { StrictMode } from "react";
import ReactDOM from "react-dom";
import App from "./App";
import { Alert } from "./compoents/Contact/Alert/Alert";
const root = document.getElementById("root");
ReactDOM.render(
  <StrictMode>
    <Alert />
    <App />
  </StrictMode>,
  root
);
