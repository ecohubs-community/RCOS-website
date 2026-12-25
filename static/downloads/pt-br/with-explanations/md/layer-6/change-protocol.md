**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Protocolo de Mudanças

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 6 — Evolução e Adaptação
- **Status:** Modelo — adapte para a sua comunidade
- **Referência RCOS:** [§8.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1), [§8.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.5), [§8.6](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Define como as regras da comunidade mudam: como uma mudança é proposta, classificada, revisada, adotada ou rejeitada, implementada e revertida — além dos caminhos estreitos para mudanças de emergência e experimentos.

---

## Como as Mudanças São Propostas

*Cláusulas RCOS: [8.1.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.1), [8.1.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.3), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.8.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.8.1)*

<details data-kind="rationale">
<summary>Por que exigir uma proposta estruturada?</summary>

Uma mudança que chega como uma ideia vaga no chat não pode ser avaliada, questionada ou revertida mais tarde. Forçar toda proposta a passar pelo mesmo formato mínimo — artefatos afetados, justificativa, riscos, reversão — transforma uma opinião em um artefato revisável e torna impossível passar uma mudança de regra pela comunidade por acidente.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare quem pode propor e onde as propostas são submetidas. Conecte isso ao Protocolo de Governança (Camada 2). Os itens sem espaço para preencher vêm do padrão; mantenha-os. Os demais são acréscimos úteis.

</details>

_<Qualquer Membro Pleno pode propor uma mudança em qualquer artefato RCOS. Declare o canal de submissão.>_ Toda proposta deve incluir:

- _<Resumo da mudança e por que ela é necessária.>_
- Artefatos, camadas e seções afetados (com links).
- Se é uma mudança permanente ou um experimento com prazo definido.
- Tipo de decisão e caminho de decisão autorizado (conforme a Matriz de Decisão, Camada 2).
- Efeito pretendido, escopo e riscos conhecidos.
- Data de vigência e período de transição, se houver.
- O que precisa ser migrado em papéis, acordos ou registros existentes.
- _<Plano de reversão e o que o acionaria.>_

## Como as Propostas São Classificadas

*Cláusulas RCOS: [8.1.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.1.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.4), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que classificar por impacto?</summary>

Nem toda mudança merece a mesma fricção. Correções de erros de digitação não deveriam exigir uma supermaioria; mudanças constitucionais não deveriam passar silenciosamente. Mapear propostas para tipos de decisão — e elevar casos ambíguos por padrão — torna o custo de uma mudança proporcional ao seu raio de impacto e protege a Camada 0 de ser erodida por pequenos movimentos.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Defina o que se enquadra em Operacional e Estratégica, de forma coerente com a Matriz de Decisão. O que conta como Constitucional e as regras abaixo da lista vêm do padrão; mantenha-os.

</details>

- **Operacional:** _<correções de redação, formatação, atualizações menores de conteúdo; não exige votação; executada pelo papel responsável dentro dos limites delegados.>_
- **Estratégica:** _<mudanças no conteúdo das Camadas 1, 3, 4 ou 5 que afetam direitos, processos ou estruturas dos membros.>_
- **Constitucional:** mudanças na Camada 0 (propósito, escopo, invariantes, restrições de identidade) ou no próprio sistema de governança (Camada 2).

> Se a classificação não for clara, ela é elevada por padrão ao tipo de maior impacto.
> Toda proposta é uma mudança permanente ou um experimento com prazo definido. Os experimentos seguem a seção Experimentos, abaixo.

## Revisão e Deliberação

*Cláusulas RCOS: [8.1.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

<details data-kind="rationale">
<summary>Por que impor janelas mínimas de deliberação?</summary>

Sem um piso para o tempo de deliberação, qualquer mudança pode ser apressada em um dia tranquilo em que poucos membros estão prestando atenção. Mínimos obrigatórios — mais longos para mudanças de maior impacto — garantem que membros que estejam viajando, doentes ou simplesmente ocupados ainda tenham uma chance real de ler, objetar ou aparecer.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Defina períodos mínimos de deliberação para cada tipo de decisão e um período de ratificação para mudanças Constitucionais. Mudanças Operacionais podem dispensar deliberação, mas os membros precisam poder vê-las e questioná-las. A frase abaixo da lista vem do padrão; mantenha-a.

</details>

- **Operacional:** _<não exige deliberação; publicada X dias antes de entrar em vigor.>_
- **Estratégica:** _<deliberação mínima de X dias; espaço de deliberação.>_
- **Constitucional:** _<deliberação mínima de Y dias; período de ratificação de Z dias após a aprovação da votação.>_

> Nenhuma mudança entra em vigor de forma instantânea ou implícita, e toda mudança pode ser revisada.

## Adoção e Publicação

*Cláusulas RCOS: [8.2.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que etapas de publicação fixas?</summary>

Uma votação que passa mas nunca é registrada é o mesmo que nenhuma votação — e pior, cria uma lacuna em que quem se lembra do resultado é quem o define. Etapas de publicação rígidas e ordenadas fecham essa lacuna e tornam "o que foi adotado" uma questão de registro, não de memória.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare as etapas ordenadas, com prazos, que devem ocorrer após a aprovação de uma proposta. A entrada no Histórico de Versões e a frase abaixo da lista vêm do padrão; mantenha-as.

</details>

Quando uma proposta é aprovada:

1. _<Arquivo da proposta movido para o arquivo de propostas aprovadas em até X dias.>_
2. _<Artefatos afetados atualizados em até X dias.>_
3. Uma entrada é adicionada ao Histórico de Versões. _<Por quem, em até X dias.>_
4. _<Campos de status atualizados nos artefatos afetados.>_
5. _<Todos os membros são informados do que muda e a partir de quando.>_

> Mudanças de regras informais, não documentadas ou "subentendidas" não são válidas.

## Rejeição

*Cláusulas RCOS: [8.2.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que arquivar propostas rejeitadas?</summary>

Ideias rejeitadas carregam tanto sinal quanto as aceitas — elas mostram o que a comunidade considerou e recusou. Manter rejeições arquivadas e acessíveis impede que a mesma proposta reapareça com um novo nome a cada seis meses e dá aos futuros membros uma visão dos caminhos não trilhados.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare o local de arquivamento das propostas rejeitadas e as condições de nova votação para revisitar a questão.

</details>

Quando uma proposta é rejeitada:

1. _<Arquivo da proposta movido para o arquivo de propostas rejeitadas em até X dias.>_
2. _<Nenhuma alteração em artefatos é feita.>_
3. _<O mecanismo de nova votação se aplica se surgirem novas informações (conforme a Matriz de Decisão, Camada 2).>_

## Transição e Migração

*Cláusulas RCOS: [8.5.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que proteger direitos existentes durante transições?</summary>

Se novas regras pudessem silenciosamente reescrever acordos existentes, a participação como membro perderia o sentido — aquilo com o que você se comprometeu poderia ser mudado por baixo dos panos. Regras explícitas de transição garantem que direitos não sejam reduzidos retroativamente e que pessoas operando sob as regras antigas tenham tempo e aviso antes que o terreno mude.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare as regras que protegem os atuais ocupantes de papéis, membros e registros quando uma mudança de regra entra em vigor, e como as regras antigas são retiradas. A primeira frase abaixo da lista vem do padrão; mantenha-a e defina o que alto impacto significa para vocês.

</details>

Quando uma mudança de regra afeta papéis, acordos ou registros existentes:

- _<Os atuais ocupantes de papéis são notificados antes da mudança entrar em vigor.>_
- _<Os direitos dos membros existentes não podem ser reduzidos sem consentimento ou uma votação Constitucional.>_
- _<Registros anteriores à mudança não são alterados retroativamente, a menos que isso faça parte explícita da proposta.>_
- _<Um período de transição pode ser definido na própria proposta.>_
- _<Como as regras antigas são retiradas: a partir de quando deixam de valer e se regras antigas e novas convivem por um tempo.>_

**Mudanças irreversíveis ou de alto impacto** têm um período de deliberação ou revisão mais longo, um limiar de decisão mais alto quando apropriado e uma declaração explícita dos riscos. _<O que conta como alto impacto; quanto tempo a mais; qual limiar.>_

## Reversão

*Cláusulas RCOS: [8.1.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que tornar a reversão simétrica à adoção?</summary>

Uma mudança que não pode ser desfeita pelo mesmo caminho que a criou é uma armadilha. Exigir que a reversão use o tipo de decisão original mantém a porta aberta para correção sem permitir que um único membro silenciosamente reverta uma decisão de nível comunitário chamando-a de "correção".

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare como as mudanças adotadas são revisadas e como são ajustadas ou revertidas. Usar o mesmo tipo de decisão e processo da adoção original é um bom padrão. A última frase vem do padrão; mantenha-a.

</details>

**Revisão das mudanças adotadas:** _<quando e por quem uma mudança adotada é avaliada, ex.: após X meses; o que leva a um ajuste ou a uma reversão, ex.: dano, instabilidade ou uma concentração de poder não intencional.>_

_<Qualquer decisão aprovada pode ser revertida pelo mesmo processo que a original. Qualquer Membro Pleno pode acionar uma nova votação ao submeter uma objeção fundamentada por escrito que não foi considerada durante a deliberação original. A reversão usa o mesmo tipo de decisão da original.>_

> Quando possível, uma mudança reversível é preferida a uma irreversível.

## Mudanças de Emergência

*Cláusulas RCOS: [8.5.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Por que permitir mudanças de emergência?</summary>

Alguns danos se desenrolam mais rápido do que uma votação pode ser convocada. Um caminho de emergência estreito e bem protegido permite que a comunidade responda a falhas genuínas de segurança ou de plataforma sem entregar a ninguém um mecanismo geral de override. O ciclo obrigatório de relato, revisão e ratificação-ou-reversão é o que impede que poderes emergenciais se tornem poderes ordinários.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Se vocês não permitem mudanças de emergência, declare isso e apague o restante. Caso contrário, defina quem pode fazê-las e em quais condições. O texto fora dos espaços para preencher vem do padrão; mantenha-o e complete os prazos e os órgãos.

</details>

Uma mudança operacional de emergência pode ser feita por _<papel>_ apenas se todas as seguintes condições forem atendidas:

1. _<Ação imediata necessária para prevenir dano à segurança ou falha de plataforma.>_
2. _<Uma votação dos Membros Plenos não pode ser convocada a tempo.>_
3. A mudança não anula um invariante da Camada 0.

Mudanças de emergência devem ser:

- _<Relatadas a todos os Membros Plenos em até X horas.>_
- Limitadas no tempo desde o início. _<Duração máxima, ex.: X dias.>_
- Revisadas posteriormente. _<Por quem e quando, ex.: na próxima reunião comunitária.>_
- Ratificadas ou revertidas. _<Por qual tipo de decisão e em quantos dias; ex.: reversão automática após Y dias.>_

## Experimentos

*Cláusulas RCOS: [8.3.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Por que tratar experimentos como um mecanismo distinto?</summary>

A comunidade precisa de uma forma de testar coisas novas sem ter que adotá-las permanentemente para testá-las. Experimentos criam esse espaço — mas só se forem limitados no tempo, rotulados e com expiração automática. Sem essas salvaguardas, um "experimento" se torna a forma mais rápida de instalar uma regra permanente sem deliberação real.

</details>

<details data-kind="instructions">
<summary>Como preencher</summary>

Declare quem pode propor um experimento e sua duração máxima, e faça referência ao Modelo de Experimento para o formato completo de submissão. As regras sem espaço para preencher vêm do padrão; mantenha-as. Se vocês não permitem experimentos, declare isso.

</details>

_<Quem pode propor um experimento e como ele é decidido, ex.: qualquer Membro Pleno por meio de decisão Estratégica; duração máxima, ex.: X meses. Veja o Modelo de Experimento para os campos obrigatórios.>_

- Todo experimento define seu escopo (o que muda e o que não muda), sua duração e pontos de revisão, os critérios de sucesso e de falha, as condições e o processo de reversão, e quem pode iniciá-lo, estendê-lo, modificá-lo ou encerrá-lo.
- Um experimento nunca anula um invariante da Camada 0 nem contorna as regras de governança da Camada 2.
- Todos os artefatos afetados são explicitamente rotulados como experimentais.
- Todo experimento tem uma data de expiração fixa e termina nela, a menos que uma decisão autorizada o renove.
- Se um experimento trouxer risco de segurança, coerção ou dano contínuo, ele é suspenso ou encerrado imediatamente por uma ação de proteção e revisado depois. _<Quem pode tomar a ação de proteção.>_
- _<Resultados e aprendizados são registrados no Registro de Aprendizado.>_

---

## Registro de Ratificação

- **Adotado em:** <AAAA-MM-DD>
- **Tipo de decisão:** Constitucional
- **Versão:** <versão>
- **Registro de decisão:** <link para o registro de decisão>
