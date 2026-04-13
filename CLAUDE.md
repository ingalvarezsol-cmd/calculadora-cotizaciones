# Calculadora de Cotizaciones — Agencia de Automatización con IA

## Descripción del Proyecto

Calculadora de cotizaciones para una agencia de automatización con IA. El servicio principal es **implementación de Chatbots con IA para empresas**.

---

## Estructura de Precios

### Precio Base (por volumen de conversaciones/mes)

| Conversaciones/mes | Precio de Implementación |
|--------------------|--------------------------|
| Hasta 500          | $2,000 USD               |
| 501 – 2,000        | $3,500 USD               |
| 2,001 – 5,000      | $5,500 USD               |
| Más de 5,000       | $8,000 USD               |

### Mantenimiento Mensual

- Siempre el **10% del precio base de implementación**
- Se calcula sobre el precio base, **NO sobre los extras**
- Excepción: "Soporte prioritario 24/7" sí se suma al mantenimiento

---

## Extras Opcionales

| Extra                                            | Costo        | Tipo             |
|--------------------------------------------------|--------------|------------------|
| Soporte multiidioma (ES + EN + PT)               | +$800 USD    | Implementación   |
| Integración con CRM (HubSpot, Salesforce, etc.)  | +$600 USD    | Implementación   |
| Entrenamiento con datos del cliente (docs, FAQs) | +$500 USD    | Implementación   |
| Soporte prioritario 24/7                         | +$300/mes    | Mantenimiento    |
| Panel de analytics y reportes                    | +$400 USD    | Implementación   |

---

## Reglas de Negocio

1. **Descuento por volumen de extras**: Si el cliente agrega 3 o más extras, se aplica **10% de descuento** sobre el total de los extras (solo sobre extras, no sobre el precio base).
2. **Mantenimiento mensual**: Se calcula sobre el precio base únicamente. "Soporte prioritario 24/7" es la única excepción que se suma al mantenimiento mensual.
3. **IVA del 16%**: Se aplica tanto a la implementación total como al mantenimiento mensual.
4. **Esquema de cobro**: 50% anticipo para iniciar el proyecto — 50% al entregar.

---

## Estructura de la Cotización

La cotización debe incluir:

- Nombre del cliente y nombre de la empresa
- Fecha de emisión
- Tabla desglosada de servicios (precio base + cada extra)
- Subtotal de implementación
- Descuento si aplica (≥3 extras → 10% sobre extras)
- IVA (16%) sobre implementación
- **Total de implementación** (con IVA)
- **Total de mantenimiento mensual** (precio base × 10% + soporte prioritario si aplica + IVA 16%)
- Nota sobre esquema de cobro (50/50)

---

## Ejemplo de Cálculo

**Cliente con 1,200 conversaciones/mes + CRM + Entrenamiento + Analytics**

- Precio base: $3,500
- Extras: $600 + $500 + $400 = $1,500 (3 extras → 10% descuento = −$150)
- Subtotal extras con descuento: $1,350
- Subtotal implementación: $3,500 + $1,350 = $4,850
- IVA (16%): $776
- **Total implementación: $5,626**
- Mantenimiento: $3,500 × 10% = $350 + IVA (16%) = $406
- **Total mantenimiento mensual: $406**

---

## Stack Tecnológico

- Proyecto web (calculadora interactiva para generar cotizaciones en PDF o pantalla)
- Sin framework definido aún — preferir soluciones simples y directas

## Notas para Claude

- Los precios están en USD
- IVA mexicano del 16% aplica a todos los montos
- El descuento del 10% aplica **solo cuando hay 3 o más extras**, y solo sobre el subtotal de extras
- "Soporte prioritario 24/7" es mensual (va al mantenimiento), los demás extras son de implementación (pago único)

---

## Regla Obligatoria: Actualización de Memoria

**Claude debe estar actualizando su memoria constantemente.**

- Guardar cualquier información nueva que aprenda sobre el usuario, el proyecto, preferencias, decisiones de negocio o feedback.
- Usar el sistema de memoria persistente (`memory/` + `MEMORY.md`) para registrar:
  - **user**: rol, preferencias, conocimiento del usuario
  - **feedback**: correcciones o validaciones sobre cómo trabajar
  - **project**: decisiones, cambios de precios, nuevos servicios, clientes relevantes
  - **reference**: enlaces o sistemas externos relacionados al negocio
- Si el usuario cambia una regla de negocio (precios, extras, descuentos), **actualizar también `CLAUDE.md`** además de guardar el cambio en memoria.
- Revisar memoria al inicio de cada conversación relevante antes de responder.
- Si una memoria queda obsoleta (ej. precio cambió), **corregirla o eliminarla** — no acumular información desactualizada.
