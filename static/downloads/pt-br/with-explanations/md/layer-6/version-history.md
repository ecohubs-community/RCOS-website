**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Histórico de Versões

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 6 — Evolução e Adaptação
- **Status:** Modelo — adapte para sua comunidade; atualizado a cada mudança adotada
- **Referência RCOS:** [§8.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2), [§8.6](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> O registro autoritativo legível por humanos de todas as mudanças adotadas na implementação RCOS da sua comunidade. Ele mostra qual versão está em vigor e mantém acessíveis as regras substituídas, com as datas em que valeram.

---

## Formato da Entrada

*Cláusulas RCOS: [8.2.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.3), [8.2.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.2.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.4), [8.7.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7.2)*

<details data-kind="rationale">
<summary>Por que registrar cada mudança adotada?</summary>

Uma governança que não consegue apontar "o que mudou, quando e por quê" é indistinguível de uma governança ditada por quem fala mais alto. Um único livro-razão apenas-acréscimo de mudanças adotadas — com as versões substituídas preservadas no controle de versão — torna o estado atual das regras inequívoco e dá aos membros, auditores e futuros administradores uma forma de reconstruir o caminho que nos trouxe até aqui.

</details>

<details data-kind="instructions">
<summary>Como preencher isto</summary>

Primeiro defina como as versões são numeradas, como os membros sabem qual está em vigor e onde ficam as versões substituídas. Depois use o modelo de entrada abaixo para cada mudança adotada; o padrão exige todos os campos, exceto o tipo de decisão, as camadas e os artefatos, que são úteis. Novas entradas são adicionadas acima da mais recente. Não edite entradas históricas — correções são registradas como novas entradas.

</details>

- **Identificadores de versão:** _<esquema de numeração, ex.: v1.0, v1.1, v2.0, e quando cada número aumenta.>_
- **Versão em vigor:** _<como é determinada, ex.: a entrada mais recente cuja data de vigência já foi alcançada.>_
- **Artefatos de referência:** _<quais documentos contam para a conformidade e onde estão.>_
- **Versões substituídas:** As regras substituídas permanecem acessíveis, junto com as datas em que estiveram em vigor. _<Onde são guardadas.>_

```markdown
## <versão> — <Título curto>

- **Adotado em:** <AAAA-MM-DD>
- **Data de vigência:** <AAAA-MM-DD>
- **Registro de decisão:** <link para o registro de decisão>
- **Tipo de decisão:** <Operacional / Estratégica / Constitucional>
- **Autoridade:** <papel ou órgão que decidiu>
- **Mecanismo e limiar:** <mecanismo de votação e limiar / autoridade delegada>
- **Resumo:** <uma a três sentenças descrevendo o que mudou.>
- **Camadas afetadas:** <ex.: Camada 2, Camada 5>
- **Artefatos alterados:** <lista de artefatos>
- **Migração e compatibilidade:** <regras de transição ou restrições de compatibilidade; "nenhuma" se não aplicável>
- **Substitui:** <versão anterior e as datas em que esteve em vigor>
```

---

## Versão Atual: v0.0 — Repositório Inicializado

- **Adotado em:** N/A
- **Data de vigência:** <AAAA-MM-DD>
- **Registro de decisão:** N/A — estrutura inicial
- **Tipo de decisão:** N/A
- **Autoridade:** N/A
- **Mecanismo e limiar:** N/A
- **Resumo:** Modelos inicializados. Todos os artefatos são modelos — nenhuma regra foi adotada ainda.
- **Camadas afetadas:** Todas (apenas estrutura inicial)
- **Artefatos alterados:** Todos os arquivos criados como modelos
- **Migração e compatibilidade:** Nenhuma — estado inicial
- **Substitui:** Nenhuma

---

_Novas entradas são adicionadas acima desta linha._
