import ReactDOM from "react-dom/client";
import "./i18n";
import App from "./App.jsx";
import "./index.css";

// vite-plugin-pwa registers the service worker from index.html.
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
