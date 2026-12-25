**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Registro de Aprendizado

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 6 — Evolução e Adaptação
- **Status:** Modelo — adapte para a sua comunidade; atualizado quando ocorrerem eventos que gerem aprendizado
- **Referência RCOS:** [§8.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.4), [§8.6](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Registra falhas importantes, adaptações, reversões e aprendizados sistêmicos. Padrões recorrentes de falha devem desencadear uma revisão estrutural, não a culpabilização individual. As entradas são adicionadas no topo (mais recentes primeiro).

---

## O Que Constitui um Evento Passível de Aprendizado

*Cláusulas RCOS: [8.4.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.4.1), [8.4.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.4.4), [8.6.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.5), [8.7.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.7.4)*

<details data-kind="rationale">
<summary>Por que definir o gatilho explicitamente?</summary>

Se "deveríamos aprender com isso" for deixado ao critério individual, as lições mais difíceis — aquelas que envolvem conflito, fracasso ou constrangimento — são justamente as que têm maior probabilidade de não serem registradas. Nomear os eventos específicos que DEVEM gerar uma entrada tira essa decisão do calor do momento e garante que aprendizados desconfortáveis sejam capturados, em vez de silenciosamente descartados.

</details>

<details data-kind="instructions">
<summary>Como preencher esta seção</summary>

Os quatro primeiros eventos e a frase abaixo da lista vêm do padrão; mantenha-os e diga o que "importante" significa para vocês. Acrescente outros eventos, indique quem é responsável pelo registro e defina a cadência de síntese.

</details>

Uma entrada DEVE ser adicionada quando ocorrer qualquer um dos seguintes eventos:

- Uma falha importante. _<O que conta, ex.: um colapso que causou dano, confusão ou quebras repetidas de processo.>_
- Uma adaptação importante. _<O que conta, ex.: uma mudança que altera significativamente o funcionamento de uma camada.>_
- Uma reversão. _<O que conta, ex.: uma decisão revertida, desfeita ou que contradiz outra regra adotada.>_
- Um aprendizado sistêmico. _<O que conta, ex.: o mesmo problema aparece pela segunda vez em outro lugar.>_
- _<Um experimento é concluído (sucesso, fracasso ou encerramento antecipado).>_
- _<Um conflito escala para a etapa de governança da Escada de Resolução de Conflitos.>_
- _<Um quase acidente: uma situação que poderia ter causado dano significativo, mas foi detectada antes que isso acontecesse.>_
- _<Qualquer evento que a comunidade identifique coletivamente como digno de aprendizado.>_

> Falhas e adaptações importantes nunca são apagadas nem escondidas. Padrões repetidos de falha levam a uma revisão estrutural, não à culpabilização de indivíduos.

_<Ajustes operacionais menores, decisões rotineiras e questões individuais totalmente resolvidas nas etapas iniciais da Escada de Resolução de Conflitos não exigem uma entrada no Registro de Aprendizado.>_

**Responsabilidade:** _<papel responsável por garantir que as entradas sejam criadas e mantidas.>_

**Cadência de síntese:** _<o Registro de Aprendizado é revisado na reunião de Reflexão e Aprendizado; o papel nomeado prepara uma breve síntese das entradas desde a última revisão, destacando padrões recorrentes.>_

---

_Nenhuma entrada ainda. A primeira entrada será adicionada quando ocorrer o primeiro evento passível de aprendizado._

---

## Formato da Entrada

*Cláusulas RCOS: [8.4.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.4.2), [8.4.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.4.3), [8.6.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-6-evolution-adaptation#8.6.5)*

<details data-kind="rationale">
<summary>Por que um modelo fixo de entrada?</summary>

A reflexão em formato livre é valiosa, mas não se agrega. Um esquema consistente — gatilho, sinais, o que mudou, resultado, responsável pelo acompanhamento — permite revisar anos de entradas em busca de padrões recorrentes e transformar incidentes isolados em evidência estrutural. Também obriga cada entrada a nomear um responsável, para que o aprendizado não pare em "nós percebemos".

</details>

<details data-kind="instructions">
<summary>Como preencher esta seção</summary>

Use o modelo abaixo para cada entrada. Cada campo impõe uma lente diferente sobre o evento; não pule o responsável pelo acompanhamento. A frase abaixo do modelo vem do padrão; mantenha-a.

</details>

```markdown
## <AAAA-MM-DD> — <Título curto>

- **Gatilho:** <O que aconteceu que motivou esta entrada>
- **Camadas/artefatos envolvidos:** <ex.: Camada 2 — Protocolo de Governança>
- **O que ocorreu e por que foi importante:** <Breve narrativa>
- **Sinais, evidências ou limiares que motivaram a ação:** <O que tornou isso visível como um problema>
- **O que foi mudado, tentado ou interrompido:** <Decisão, experimento ou alteração de regra>
- **Resultado:** <Resultado após a revisão, se conhecido>
- **Responsável pelo acompanhamento e prazo:** <Nome / papel e data, ou "nenhum">
```

> Os membros podem ler as entradas conforme as regras de acesso à informação do Manual de Operações (Camada 5).
