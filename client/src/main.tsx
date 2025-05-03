// Importar a configuração do i18n (deve vir primeiro)
import './i18n';

import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles/youtube-player.css";
import "./styles/video-player.css";
import "./styles/youtube-cleanup.css";

createRoot(document.getElementById("root")!).render(<App />);
