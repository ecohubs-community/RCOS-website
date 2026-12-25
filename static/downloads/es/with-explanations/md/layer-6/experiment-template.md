**RCOS — Sistema Operativo de Comunidad Regenerativa**

# Plantilla de Experimento

- **Plantilla:** basada en [RCOS-Core v0.1](https://rcos.ecohubs.community/es/standard/core/0.1) (plantilla del 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Capa:** 6 — Evolución y Adaptación
- **Estado:** Plantilla — úsala para proponer un experimento acotado en el tiempo
- **Referencia RCOS:** [§8.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3), [§8.7](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.7)

> Los experimentos permiten que la comunidad pruebe un cambio sin adoptarlo de forma permanente. Para mantener la seguridad, cada experimento DEBE estar acotado en el tiempo, etiquetado y con expiración automática — y DEBE registrar sus resultados en el Registro de Aprendizajes.

---

## Campos Requeridos

*Cláusulas RCOS: [8.3.1](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>¿Por qué se requieren estos campos?</summary>

Sin alcance, duración, criterios de éxito y reversión, un "experimento" es simplemente un cambio permanente con un nombre más amigable. Obligar a cada propuesta a especificar qué cambia, cuándo termina, cómo se evaluará y cómo se revertirá mantiene la experimentación reversible — e impide que la etiqueta de experimento se use para eludir la deliberación.

</details>

<details data-kind="instructions">
<summary>Cómo completar esto</summary>

Completa cada campo. La duración máxima la establece tu Protocolo de Cambios. El tipo de decisión y la autoridad tienen que provenir de la Matriz de Decisiones. Las frases sin marcador provienen del estándar; mantenlas.

</details>

- **Título:** _<nombre breve del experimento.>_
- **Proponente:** _<nombre del miembro.>_
- **Tipo de decisión:** _<según la Matriz de Decisiones, p. ej. Estratégica.>_
- **Alcance:** _<exactamente qué se está probando y qué permanece explícitamente sin cambios; qué artefactos y comportamientos se ven afectados.>_
- **Duración:** _<fecha de inicio — fecha de fin; duración máxima según lo establecido por el Protocolo de Cambios.>_
- **Puntos de revisión:** _<al menos una revisión intermedia; especifica fechas y qué se revisa.>_
- **Criterios de éxito:** _<condiciones observables que justificarían hacer el cambio permanente.>_
- **Criterios de fallo:** _<condiciones observables que terminarían el experimento anticipadamente.>_
- **Condiciones y proceso de reversión:** _<qué activa la reversión y cómo se ejecuta.>_
- **Ruta de decisión autorizada:** _<quién puede iniciar, extender, modificar o terminar el experimento, según la Matriz de Decisiones.>_
- **Límites:** Este experimento no anula ningún invariante de la Capa 0 ni elude las reglas de gobernanza de la Capa 2.
- **Etiquetado:** Todos los artefactos afectados por el experimento están explícitamente etiquetados como experimentales durante toda su duración.
- **Suspensión de seguridad:** Si el experimento introduce un riesgo de seguridad, coerción o daño sostenido, se suspende o termina de inmediato y se revisa después. _<Quién puede hacerlo, según el Protocolo de Cambios.>_

## Expiración y Renovación

*Cláusulas RCOS: [8.3.4](https://rcos.ecohubs.community/es/standard/core/0.1/layer-6-evolution-adaptation#8.3.4)*

<details data-kind="rationale">
<summary>¿Por qué los experimentos deben expirar?</summary>

La comunidad necesita la opción de revertir. La expiración automática obliga a tomar una decisión deliberada para hacer el cambio permanente — en lugar de una deriva lenta en la que nadie recuerda que alguna vez fue condicional.

</details>

<details data-kind="instructions">
<summary>Cómo completar esto</summary>

La primera frase proviene del estándar; mantenla. Después indica el mecanismo de renovación y la obligación de registrar los resultados en el Registro de Aprendizajes.

</details>

- El experimento termina en su fecha de expiración salvo que una decisión autorizada lo renueve. _<Cómo se decide una renovación, p. ej. una nueva propuesta y una nueva votación Estratégica.>_
- _<Los resultados y aprendizajes se registran en el Registro de Aprendizajes.>_

---

## Registro de Resultado (se completa al finalizar el experimento)

- **Fecha de finalización:**
- **Resultado:** _<Adoptado permanentemente / Revertido / Modificado y ejecutado de nuevo / Terminado anticipadamente>_
- **Registro de decisión:** _<enlace a la votación o decisión>_
- **Entrada en el Registro de Aprendizajes:** _<enlace>_
- **Resumen:** _<dos a cuatro oraciones sobre qué se probó, qué se observó y qué se decidió.>_
