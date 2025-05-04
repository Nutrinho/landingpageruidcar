import React from "react";
import ReactDOM from "react-dom/client";
import { getI18n } from "react-i18next";
import App from "./App";
import "./index.css";
import "./i18n";

// Verificar localStorage para tema
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Usar tema claro como padrão, apenas usar dark se explicitamente salvo como 'dark'
if (savedTheme === 'dark') {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
  // Se o tema não foi salvo ainda, definir como light por padrão
  if (!savedTheme) {
    localStorage.setItem('theme', 'light');
  }
}

// Verificar idioma
const savedLanguage = localStorage.getItem('language');
if (savedLanguage) {
  console.log("Usando idioma salvo do localStorage:", savedLanguage);
  getI18n().changeLanguage(savedLanguage);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);