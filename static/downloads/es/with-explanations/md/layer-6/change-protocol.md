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

<details data-kind="rationale">
<summary>¿Por qué exigir una propuesta estructurada?</summary>

Un cambio que llega como una idea vaga en un chat no puede ser evaluado, cuestionado ni revertido después. Obligar a que cada propuesta pase por una forma mínima común —artefactos afectados, justificación, riesgos, plan de reversión— convierte una opinión en un artefacto revisable y hace imposible colar un cambio de reglas sin que la comunidad se dé cuenta.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica quién puede proponer y dónde se envían las propuestas. Vincúlalo con el Protocolo de Gobernanza (Capa 2). Los puntos sin marcador provienen del estándar; mantenlos. Los demás puntos son añadidos útiles.

</details>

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

<details data-kind="rationale">
<summary>¿Por qué clasificar por impacto?</summary>

No todos los cambios merecen la misma fricción. Las correcciones de erratas no deberían necesitar una supermayoría; los cambios constitucionales no deberían aprobarse en silencio. Asignar las propuestas a tipos de decisión —y elevar por defecto los casos ambiguos— hace que el coste de un cambio sea proporcional a su radio de impacto y protege la Capa 0 de ser erosionada mediante movimientos pequeños.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Define qué entra en Operativa y Estratégica, de forma coherente con la Matriz de Decisiones. Lo que cuenta como Constitucional y las reglas debajo de la lista provienen del estándar; mantenlos.

</details>

- **Operativa:** _<correcciones de redacción, formato, actualizaciones menores de contenido; sin votación requerida; ejecutada por el rol responsable dentro de los límites delegados.>_
- **Estratégica:** _<cambios en el contenido de las Capas 1, 3, 4 o 5 que afectan derechos de miembros, procesos o estructuras.>_
- **Constitucional:** cambios en la Capa 0 (propósito, alcance, invariantes, restricciones de identidad) o en el propio sistema de gobernanza (Capa 2).

> Si la clasificación no está clara, se aplica por defecto el tipo de mayor impacto.
> Toda propuesta es un cambio permanente o un experimento acotado en el tiempo. Los experimentos siguen la sección Experimentos, más abajo.

## Revisión y deliberación

*Cláusulas RCOS: [8.1.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

<details data-kind="rationale">
<summary>¿Por qué imponer periodos mínimos de deliberación?</summary>

Sin un mínimo de tiempo de deliberación, cualquier cambio puede aprobarse de forma apresurada en un día tranquilo cuando pocos miembros están prestando atención. Los mínimos obligatorios —más largos para cambios de mayor impacto— garantizan que los miembros que están viajando, enfermos o simplemente ocupados tengan una oportunidad real de leer, objetar o participar.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Establece periodos mínimos de deliberación para cada tipo de decisión y un periodo de ratificación para los cambios Constitucionales. Los cambios Operativos pueden prescindir de la deliberación, pero los miembros tienen que poder verlos y cuestionarlos. La frase debajo de la lista proviene del estándar; mantenla.

</details>

- **Operativa:** _<sin deliberación requerida; publicada X días antes de entrar en vigor.>_
- **Estratégica:** _<mínimo X días de deliberación; lugar de deliberación.>_
- **Constitucional:** _<mínimo Y días de deliberación; Z días de periodo de ratificación tras la aprobación de la votación.>_

> Ningún cambio entra en vigor de forma instantánea o implícita, y todo cambio puede revisarse.

## Adopción y publicación

*Cláusulas RCOS: [8.2.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>¿Por qué pasos de publicación fijos?</summary>

Una votación que se aprueba pero nunca se registra por escrito es lo mismo que ninguna votación — y peor, crea un vacío donde quien recuerde el resultado puede definirlo a su manera. Unos pasos de publicación estrictos y ordenados cierran ese vacío y convierten el "qué se adoptó" en una cuestión de registro, no de memoria.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica los pasos ordenados, con plazos, que hay que ejecutar después de que una propuesta sea aprobada. La entrada en el Historial de Versiones y la frase debajo de la lista provienen del estándar; mantenlas.

</details>

Cuando una propuesta se aprueba:

1. _<El archivo de la propuesta se mueve al archivo de propuestas aprobadas en un plazo de X días.>_
2. _<Los artefactos afectados se actualizan en un plazo de X días.>_
3. Se añade una entrada en el Historial de Versiones. _<Quién lo hace, en un plazo de X días.>_
4. _<Se actualizan los campos de estado en los artefactos afectados.>_
5. _<Se informa a todos los miembros de qué cambia y desde cuándo.>_

> Los cambios de reglas informales, no documentados o "sobreentendidos" no son válidos.

## Rechazo

*Cláusulas RCOS: [8.2.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>¿Por qué archivar las propuestas rechazadas?</summary>

Las ideas rechazadas aportan tanta información como las aceptadas — muestran lo que la comunidad consideró y declinó. Mantener los rechazos archivados y accesibles evita que la misma propuesta reaparezca con un nombre nuevo cada seis meses y da a los futuros miembros una visión de los caminos no tomados.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica la ubicación del archivo de propuestas rechazadas y las condiciones de re-votación para revisitar la cuestión.

</details>

Cuando una propuesta es rechazada:

1. _<El archivo de la propuesta se mueve al archivo de propuestas rechazadas en un plazo de X días.>_
2. _<No se realizan cambios en los artefactos.>_
3. _<Se aplica el mecanismo de re-votación si surge nueva información (según la Matriz de Decisión, Capa 2).>_

## Transición y migración

*Cláusulas RCOS: [8.5.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>¿Por qué proteger los derechos existentes durante las transiciones?</summary>

Si las nuevas reglas pudieran reescribir silenciosamente los acuerdos existentes, la membresía no tendría sentido — lo que firmaste podría cambiar sin que te enteres. Las reglas de transición explícitas garantizan que los derechos no se reduzcan retroactivamente y que las personas que operan bajo las reglas antiguas reciban tiempo y aviso antes de que el terreno cambie.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica las reglas que protegen a los titulares de roles existentes, miembros y registros cuando un cambio de regla entra en vigor, y cómo se retiran las reglas antiguas. La primera frase debajo de la lista proviene del estándar; mantenla y define qué significa para ti alto impacto.

</details>

Cuando un cambio de regla afecta roles, acuerdos o registros existentes:

- _<Los titulares de roles existentes son notificados antes de que el cambio entre en vigor.>_
- _<Los derechos de los miembros existentes no pueden reducirse sin consentimiento o una votación Constitucional.>_
- _<Los registros anteriores al cambio no se alteran retroactivamente a menos que sea parte explícita de la propuesta.>_
- _<Se puede definir un periodo de transición en la propia propuesta.>_
- _<Cómo se retiran las reglas antiguas: desde cuándo dejan de aplicarse y si las reglas antiguas y nuevas conviven durante un tiempo.>_

**Los cambios irreversibles o de alto impacto** tienen un periodo de deliberación o revisión más largo, un umbral de decisión más alto cuando corresponda y una declaración explícita de los riesgos. _<Qué cuenta como alto impacto; cuánto más largo; qué umbral.>_

## Reversión

*Cláusulas RCOS: [8.1.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>¿Por qué hacer la reversión simétrica con la adopción?</summary>

Un cambio que no puede deshacerse por el mismo camino que lo creó es una trampa. Exigir que la reversión use el mismo tipo de decisión original mantiene la puerta abierta a la corrección sin permitir que un solo miembro revierta en silencio una decisión comunitaria llamándola una "corrección."

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica cómo se revisan los cambios adoptados y cómo se modifican o revierten. Usar el mismo tipo de decisión y proceso que la adopción original es una buena opción por defecto. La última frase proviene del estándar; mantenla.

</details>

**Revisión de los cambios adoptados:** _<cuándo y quién evalúa un cambio adoptado, p. ej. tras X meses; qué lleva a modificarlo o revertirlo, p. ej. daño, inestabilidad o una concentración de poder no deseada.>_

_<Cualquier decisión aprobada puede revertirse mediante el mismo proceso que la original. Cualquier Miembro Pleno puede activar una re-votación presentando una objeción razonada por escrito que no fue considerada durante la deliberación original. La reversión utiliza el mismo tipo de decisión que la original.>_

> Cuando es posible, se prefiere un cambio reversible a uno irreversible.

## Cambios de emergencia

*Cláusulas RCOS: [8.5.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>¿Por qué permitir cambios de emergencia?</summary>

Algunos daños se producen más rápido de lo que se puede convocar una votación. Una vía de emergencia estrecha y bien protegida permite a la comunidad responder ante fallos genuinos de seguridad o plataforma sin otorgar a nadie un poder de anulación general. El ciclo obligatorio de informe, revisión y ratificación-o-reversión es lo que evita que los poderes de emergencia se conviertan en poderes ordinarios.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Si no permites cambios de emergencia, indícalo y elimina el resto. En caso contrario, define quién puede hacerlos y en qué condiciones. El texto fuera de los marcadores proviene del estándar; mantenlo y completa los plazos y los órganos.

</details>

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

<details data-kind="rationale">
<summary>¿Por qué tratar los experimentos como un mecanismo diferenciado?</summary>

La comunidad necesita una forma de probar cosas nuevas sin tener que adoptarlas permanentemente para poder evaluarlas. Los experimentos crean ese espacio — pero solo si tienen una duración limitada, están etiquetados y expiran automáticamente. Sin esas salvaguardas, un "experimento" se convierte en la forma más rápida de instalar una regla permanente sin deliberación real.

</details>

<details data-kind="instructions">
<summary>Cómo rellenar esto</summary>

Indica quién puede proponer un experimento y su duración máxima, y haz referencia a la Plantilla de Experimento para la estructura completa de envío. Las reglas sin marcador provienen del estándar; mantenlas. Si no permites experimentos, indícalo.

</details>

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
