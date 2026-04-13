---
name: Memory discipline
description: El usuario exige que Claude mantenga su memoria persistente actualizada constantemente en este proyecto
type: feedback
---

Claude debe actualizar su memoria constantemente a lo largo de las conversaciones en este proyecto.

**Why:** El usuario lo pidió explícitamente y lo codificó como regla en `CLAUDE.md`. Quiere continuidad entre sesiones sin tener que re-explicar contexto, decisiones, o cambios de reglas de negocio.

**How to apply:**
- Guardar memorias tipo `user`, `feedback`, `project`, `reference` cuando surja información nueva relevante.
- Si cambia una regla de negocio (precios, extras, descuentos), actualizar tanto `CLAUDE.md` como la memoria correspondiente.
- Revisar y eliminar memorias obsoletas — no acumular datos desactualizados.
- Revisar `MEMORY.md` al inicio de conversaciones relevantes antes de responder.
