import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import GlobalError from "./components/GlobalError";

createRoot(document.getElementById("root")!).render(
    <GlobalError>
        <App />
    </GlobalError>
);
