import { createRoot } from "react-dom/client";
import { BrowserRouter, } from "react-router";
import "./index.css";
import Root from "./Components/Root/Root.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <Root/>
  </BrowserRouter>
);
