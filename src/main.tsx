// App entry point

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./app.css";
import "./i18n";

createRoot(document.getElementById("root")!).render(<App />);
