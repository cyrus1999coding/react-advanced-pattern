import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
import Cpp from "./Cpp";
import "./css/main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */} 
    <Cpp />
  </StrictMode>,
);
