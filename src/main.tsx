import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./editorial.css";

const root = document.getElementById("root")!;
// Production HTML is prerendered (prerender.mjs); the dev server serves an empty root.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
