**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Modelo de Experimento

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 6 — Evolução e Adaptação
- **Status:** Modelo — use para propor um experimento com prazo definido
- **Referência RCOS:** [§8.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3), [§8.7](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7)

> Experimentos permitem que a comunidade teste uma mudança sem adotá-la permanentemente. Para serem seguros, todos os experimentos devem ter prazo definido, estar rotulados e expirar automaticamente — e devem registrar seus resultados no Registro de Aprendizados (Learning Log).

---

## Campos Obrigatórios

*Cláusulas RCOS: [8.3.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

- **Título:** _<nome curto do experimento.>_
- **Proponente:** _<nome do membro.>_
- **Tipo de decisão:** _<conforme a Matriz de Decisão, ex.: Estratégica.>_
- **Escopo:** _<exatamente o que está sendo testado e o que explicitamente permanece igual; quais artefatos e comportamentos são afetados.>_
- **Duração:** _<data de início — data de término; duração máxima conforme definida pelo Protocolo de Mudança.>_
- **Pontos de revisão (checkpoints):** _<no mínimo um check-in no meio do percurso; especifique as datas e o que será revisado.>_
- **Critérios de sucesso:** _<condições observáveis que justificariam tornar a mudança permanente.>_
- **Critérios de falha:** _<condições observáveis que encerrariam o experimento antes do prazo.>_
- **Condições e processo de rollback:** _<o que dispara o rollback e como ele é executado.>_
- **Caminho de decisão autorizado:** _<quem pode iniciar, estender, modificar ou encerrar o experimento, conforme a Matriz de Decisão.>_
- **Limites:** Este experimento não anula nenhum invariante da Camada 0 nem contorna as regras de governança da Camada 2.
- **Rotulagem:** Todos os artefatos afetados pelo experimento são explicitamente rotulados como experimentais durante toda a duração.
- **Suspensão por segurança:** Se o experimento trouxer risco de segurança, coerção ou dano contínuo, ele é suspenso ou encerrado imediatamente e revisado depois. _<Quem pode fazer isso, conforme o Protocolo de Mudanças.>_

## Expiração e Renovação

*Cláusulas RCOS: [8.3.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.4)*

- O experimento termina na data de expiração, a menos que uma decisão autorizada o renove. _<Como uma renovação é decidida, ex.: uma nova proposta e uma nova votação Estratégica.>_
- _<Os resultados e aprendizados são registrados no Registro de Aprendizados.>_

---

## Registro de Resultados (preenchido ao final do experimento)

- **Data de término:**
- **Resultado:** _<Adotado permanentemente / Revertido / Modificado e refeito / Encerrado antecipadamente>_
- **Registro da decisão:** _<link para a votação ou decisão>_
- **Entrada no Registro de Aprendizados:** _<link>_
- **Resumo:** _<duas a quatro frases sobre o que foi testado, o que foi observado e o que foi decidido.>_
