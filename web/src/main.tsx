import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { registerOffline } from "./offline";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("The page has no #root element");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Offline access, in built sites only: the development server serves fresh modules itself.
if (import.meta.env.PROD) registerOffline();
