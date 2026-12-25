**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Matriz de Decisão

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 2 — Governança e Lógica de Decisão
- **Status:** Modelo — adapte para sua comunidade
- **Referência RCOS:** [§4.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.2), [§4.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.4), [§4.7](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.7)

> Mapeia cada tipo e domínio de decisão para um papel ou órgão autorizado, mecanismo, limiar e caminho de escalonamento. Decisões tomadas fora desta matriz são consideradas inválidas.

---

## Princípios de Votação

*Cláusulas RCOS: [4.2.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.2.1), [4.2.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.2.2), [4.2.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.2.3), [4.2.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.2.4)*

- **Plataforma de votação:** _<ex.: Snapshot, Loomio, consenso presencial.>_
- **Limiar operacional:** _<ex.: nenhuma votação necessária — delegada ao detentor do papel operacional relevante conforme o Registro de Papéis.>_
- **Limiar estratégico:** _<ex.: maioria simples (>50%); deliberação mínima de X dias.>_
- **Limiar constitucional:** _<ex.: supermaioria (≥⅔); deliberação mínima de Y dias; período de ratificação de Z dias.>_
- **Empate:** _<ex.: a proposta falha; o status quo é mantido.>_
- **Nova votação:** _<ex.: qualquer Membro Pleno pode acionar nova votação com uma objeção escrita e fundamentada citando uma consideração não abordada durante a deliberação.>_
- **Objeção fundamentada:** _<defina o que qualifica como objeção fundamentada — citar uma consideração específica não levantada durante a deliberação; discordância geral não qualifica.>_
- **Limite de gastos da autoridade delegada:** _<ex.: R$ 0; ou defina um limiar abaixo do qual gastos delegados são permitidos.>_
- _<Outros princípios de votação que sua comunidade queira declarar.>_

As decisões coletivas são tomadas somente pelos mecanismos definidos nesta matriz, nunca por mecanismos informais ou improvisados.

---

## Matriz

*Cláusulas RCOS: [4.4.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.4.1), [4.4.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.4.2), [4.4.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.4.3), [4.4.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.4.4)*

| Domínio da Decisão | Tipo de Decisão | Órgão Autorizado | Participantes Elegíveis | Mecanismo | Limiar | Condições de Bloqueio / Veto | Escalonamento |
|---|---|---|---|---|---|---|---|
| _<ex.: Admissão de membros>_ | _<Operacional / Estratégica / Constitucional>_ | _<papel ou órgão>_ | _<quem participa>_ | _<votação / delegada>_ | _<limiar>_ | _<condições de bloqueio>_ | _<caminho de escalonamento>_ |
| _<ex.: Gastos da tesouraria — pequenos>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ |
| _<ex.: Gastos da tesouraria — grandes>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ |
| Mudanças no sistema de governança | Constitucional | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ |
| Mudanças no propósito, no escopo, nos invariantes ou nas restrições de identidade (Camada 0) | Constitucional | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ | _<...>_ |

> **Validade:** Uma decisão tomada fora desta matriz é inválida. Todos os membros podem consultar a matriz a qualquer momento.

> **Detentores de papéis operacionais:** Cada decisão operacional é executada pelo detentor do papel nomeado responsável por aquele domínio, agindo dentro de seu escopo definido conforme o Registro de Papéis (Camada 5). Quando uma decisão abrange múltiplos domínios, cada detentor de papel age dentro de seu próprio escopo.

## Definições dos Tipos de Decisão

*Cláusulas RCOS: [4.1.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.1.1), [4.1.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.1.2), [4.1.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.1.3), [4.1.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.1.4), [4.1.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-2-governance-decision-logic#4.1.5)*

- **Operacional** — funcionamento cotidiano e execução dentro das regras existentes. _<Processo, ex.: executado pelo detentor do papel relevante sem votação.>_
- **Estratégica** — direção de longo prazo, alocação de recursos significativos ou criação/remoção de estruturas importantes. _<O que conta como significativo ou importante aqui, ex.: gastos acima de R$ X; processo, ex.: votação dos Membros Plenos com um período de deliberação definido.>_
- **Constitucional** — mudanças na Camada 0 (propósito, escopo, invariantes, restrições de identidade) ou no próprio sistema de governança. _<Processo, ex.: votação dos Membros Plenos, supermaioria e um período de ratificação.>_
- _<Quem resolve uma disputa sobre o tipo de uma decisão.>_

> Cada decisão coletiva tem exatamente um destes tipos. Se não puder ser claramente classificada, ela é tratada por padrão como o tipo de maior impacto.

---

## Registro de Ratificação

- **Adotado em:** <AAAA-MM-DD>
- **Tipo de decisão:** Constitucional
- **Versão:** <versão>
- **Registro de decisão:** <link para o registro de decisão>
