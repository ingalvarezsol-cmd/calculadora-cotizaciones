---
name: Project stack & design decisions
description: Stack técnico, paleta visual y decisiones de diseño de la calculadora de cotizaciones
type: project
---

**Stack:** Next.js 16.2.3 (App Router, TypeScript, Turbopack) · Tailwind CSS v4 · Framer Motion 12 · lucide-react · jspdf + html2canvas-pro · vitest.

**Diseño:** Dark glassmorphism + neón. Paleta: night `#05060A`, cyan-neon `#22D3EE`, violet-neon `#8B5CF6`, magenta-neon `#EC4899`. Tipografía: Space Grotesk (display) + JetBrains Mono (cifras/montos) vía `next/font`.

**Elementos únicos:**
- Aurora background animado con `@property` + keyframes.
- `DotGrid` canvas con puntos reactivos al mouse (cyan→violet por distancia).
- `VolumeTierStepper` luminoso con pulso neón en tier activo (reemplaza select).
- Chips 3D para extras con glow cyan (implementación) / magenta (mantenimiento).
- `AnimatedNumber` con Framer Motion para roll animado de totales.
- Grain overlay SVG inline.

**Why:** El usuario pidió un diseño padre, premium, con animaciones, tipografía poco común y elementos no predeterminados. Estas decisiones cumplen ese brief.

**How to apply:** Si se pide agregar componentes o vistas nuevas, reutilizar las utilities `glass`, `glass-strong`, `neon-cyan`, `neon-violet`, `text-gradient` definidas en `app/globals.css`. Para números usar `AnimatedNumber`. Respetar la paleta (night/foam/cyan-neon/violet-neon/magenta-neon) y Space Grotesk + JetBrains Mono.
