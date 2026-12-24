# Mi tutora de inglés

App privada de Harold para practicar inglés conversando con Clara, una tutora con IA.

- **Conversar:** situaciones de práctica con correcciones explicadas en español.
- **Repasar:** errores y palabras nuevas con repaso espaciado.
- **Progreso:** racha, respuestas por día e informes.

## Dónde funciona

La app en uso vive en Claude: https://claude.ai/artifact/43yyva7NVSmgDHzrQ6o4dK

Este repositorio es el respaldo del código. La conversación, la voz de Clara, el botón "Hablar" y el progreso guardado
dependen de `window.claude`, que solo existe dentro de Claude. Abierta en Netlify o
GitHub Pages, la página se ve, pero Clara no responde y nada se guarda.
