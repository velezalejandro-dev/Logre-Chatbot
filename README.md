# Logré: tu compañero financiero

Un chat para preguntarle "¿esto tiene sentido?" antes de tomar una decisión con tu dinero.
Se inspira en las ideas de Carl Richards (*The Behavior Gap*, *The One-Page Financial Plan*), escritas con palabras propias en `prompt.mjs`.

## Cómo correrlo

```bash
npm install
ant auth login        # o: export ANTHROPIC_API_KEY=...
npm start             # abre http://localhost:3000
```

## Cómo ahorra tokens

| Palanca | Valor por defecto | Variable |
|---|---|---|
| Prompt del sistema corto (~700 tokens) y cacheado | — | `prompt.mjs` |
| Solo los últimos mensajes se envían | 6 | `HISTORY_TURNS` |
| Tope de respuesta | 1200 tokens | `MAX_TOKENS` |
| Razonamiento mínimo | `low` | `EFFORT` |
| Respuestas de ~150 palabras con veredicto 🟢🟡🔴 | — | `prompt.mjs` |
| Modelo | `claude-opus-5-5` | `MODEL` (ej. `claude-haiku-5-5`, ~40× más barato) |

Cada respuesta imprime en la consola los tokens usados (`in`, `cache_read`, `out`).

> Logré es una herramienta educativa, no un asesor financiero con licencia.
