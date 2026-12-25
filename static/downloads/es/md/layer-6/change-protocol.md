**RCOS — Sistema Operativo de Comunidad Regenerativa**

# Protocolo de Cambios

- **Plantilla:** basada en [RCOS-Core v0.1](https://rcos.ecohubs.community/es/standard/core/0.1) (plantilla del 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Capa:** 6 — Evolución y Adaptación
- **Estado:** Plantilla — adaptar para tu comunidad
- **Referencia RCOS:** [§8.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1), [§8.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5), [§8.6](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Define cómo cambian las reglas de la comunidad: cómo se propone, clasifica, revisa, adopta o rechaza, implementa y revierte un cambio — además de las vías estrechas para cambios de emergencia y experimentos.

---

## Cómo se proponen los cambios

*Cláusulas RCOS: [8.1.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.1), [8.1.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.3), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.8.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.8.1)*

_<Cualquier Miembro Pleno puede proponer un cambio a cualquier artefacto RCOS. Indica el canal de envío.>_ Cada propuesta DEBE incluir:

- _<Resumen del cambio y por qué es necesario.>_
- Artefactos, capas y secciones afectados (con enlaces).
- Si es un cambio permanente o un experimento acotado en el tiempo.
- Tipo de decisión y vía de decisión autorizada (según la Matriz de Decisiones, Capa 2).
- Efecto previsto, alcance y riesgos conocidos.
- Fecha de entrada en vigor y período de transición, si lo hay.
- Qué debe migrarse en los roles, acuerdos o registros existentes.
- _<Plan de reversión y qué lo activaría.>_

## Cómo se clasifican las propuestas

*Cláusulas RCOS: [8.1.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.1.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.4), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

- **Operativa:** _<correcciones de redacción, formato, actualizaciones menores de contenido; sin votación requerida; ejecutada por el rol responsable dentro de los límites delegados.>_
- **Estratégica:** _<cambios en el contenido de las Capas 1, 3, 4 o 5 que afectan derechos de miembros, procesos o estructuras.>_
- **Constitucional:** cambios en la Capa 0 (propósito, alcance, invariantes, restricciones de identidad) o en el propio sistema de gobernanza (Capa 2).

> Si la clasificación no está clara, se aplica por defecto el tipo de mayor impacto.
> Toda propuesta es un cambio permanente o un experimento acotado en el tiempo. Los experimentos siguen la sección Experimentos, más abajo.

## Revisión y deliberación

*Cláusulas RCOS: [8.1.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

- **Operativa:** _<sin deliberación requerida; publicada X días antes de entrar en vigor.>_
- **Estratégica:** _<mínimo X días de deliberación; lugar de deliberación.>_
- **Constitucional:** _<mínimo Y días de deliberación; Z días de periodo de ratificación tras la aprobación de la votación.>_

> Ningún cambio entra en vigor de forma instantánea o implícita, y todo cambio puede revisarse.

## Adopción y publicación

*Cláusulas RCOS: [8.2.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

Cuando una propuesta se aprueba:

1. _<El archivo de la propuesta se mueve al archivo de propuestas aprobadas en un plazo de X días.>_
2. _<Los artefactos afectados se actualizan en un plazo de X días.>_
3. Se añade una entrada en el Historial de Versiones. _<Quién lo hace, en un plazo de X días.>_
4. _<Se actualizan los campos de estado en los artefactos afectados.>_
5. _<Se informa a todos los miembros de qué cambia y desde cuándo.>_

> Los cambios de reglas informales, no documentados o "sobreentendidos" no son válidos.

## Rechazo

*Cláusulas RCOS: [8.2.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

Cuando una propuesta es rechazada:

1. _<El archivo de la propuesta se mueve al archivo de propuestas rechazadas en un plazo de X días.>_
2. _<No se realizan cambios en los artefactos.>_
3. _<Se aplica el mecanismo de re-votación si surge nueva información (según la Matriz de Decisión, Capa 2).>_

## Transición y migración

*Cláusulas RCOS: [8.5.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

Cuando un cambio de regla afecta roles, acuerdos o registros existentes:

- _<Los titulares de roles existentes son notificados antes de que el cambio entre en vigor.>_
- _<Los derechos de los miembros existentes no pueden reducirse sin consentimiento o una votación Constitucional.>_
- _<Los registros anteriores al cambio no se alteran retroactivamente a menos que sea parte explícita de la propuesta.>_
- _<Se puede definir un periodo de transición en la propia propuesta.>_
- _<Cómo se retiran las reglas antiguas: desde cuándo dejan de aplicarse y si las reglas antiguas y nuevas conviven durante un tiempo.>_

**Los cambios irreversibles o de alto impacto** tienen un periodo de deliberación o revisión más largo, un umbral de decisión más alto cuando corresponda y una declaración explícita de los riesgos. _<Qué cuenta como alto impacto; cuánto más largo; qué umbral.>_

## Reversión

*Cláusulas RCOS: [8.1.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

**Revisión de los cambios adoptados:** _<cuándo y quién evalúa un cambio adoptado, p. ej. tras X meses; qué lleva a modificarlo o revertirlo, p. ej. daño, inestabilidad o una concentración de poder no deseada.>_

_<Cualquier decisión aprobada puede revertirse mediante el mismo proceso que la original. Cualquier Miembro Pleno puede activar una re-votación presentando una objeción razonada por escrito que no fue considerada durante la deliberación original. La reversión utiliza el mismo tipo de decisión que la original.>_

> Cuando es posible, se prefiere un cambio reversible a uno irreversible.

## Cambios de emergencia

*Cláusulas RCOS: [8.5.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

Un cambio operativo de emergencia puede ser realizado por _<rol>_ solo si se cumplen todas las condiciones siguientes:

1. _<Se requiere acción inmediata para prevenir un daño a la seguridad o un fallo de plataforma.>_
2. _<No se puede convocar una votación de Miembros Plenos a tiempo.>_
3. El cambio no anula un invariante de la Capa 0.

Los cambios de emergencia DEBEN:

- _<Ser comunicados a todos los Miembros Plenos en un plazo de X horas.>_
- Estar acotados en el tiempo desde el inicio. _<Duración máxima, p. ej. X días.>_
- Ser revisados a posteriori. _<Por quién y cuándo, p. ej. en la siguiente reunión comunitaria.>_
- Ser ratificados o revertidos. _<Mediante qué tipo de decisión y en cuántos días; p. ej. reversión automática tras Y días.>_

## Experimentos

*Cláusulas RCOS: [8.3.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

_<Quién puede proponer un experimento y cómo se decide, p. ej. cualquier Miembro Pleno mediante decisión Estratégica; duración máxima, p. ej. X meses. Consulta la Plantilla de Experimento para los campos requeridos.>_

- Cada experimento define su alcance (qué cambia y qué no), su duración y puntos de revisión, los criterios de éxito y de fallo, las condiciones y el proceso de reversión, y quién puede iniciarlo, extenderlo, modificarlo o terminarlo.
- Un experimento nunca anula un invariante de la Capa 0 ni elude las reglas de gobernanza de la Capa 2.
- Todos los artefactos afectados están explícitamente etiquetados como experimentales.
- Cada experimento tiene una fecha de expiración fija y termina en ella salvo que una decisión autorizada lo renueve.
- Si un experimento introduce un riesgo de seguridad, coerción o daño sostenido, se suspende o termina de inmediato mediante una acción de protección y se revisa después. _<Quién puede tomar la acción de protección.>_
- _<Los resultados y aprendizajes se registran en el Registro de Aprendizajes.>_

---

## Registro de ratificación

- **Adoptado:** <AAAA-MM-DD>
- **Tipo de decisión:** Constitucional
- **Versión:** <versión>
- **Registro de decisión:** <enlace al registro de decisión>
