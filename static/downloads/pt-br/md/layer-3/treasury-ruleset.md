**RCOS — Sistema Operacional de Comunidade Regenerativa**

# Regulamento da Tesouraria

- **Modelo:** baseado no [RCOS-Core v0.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1) (modelo de 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Camada:** 3 — Sistema Econômico e de Recursos
- **Status:** Modelo — adapte para a sua comunidade
- **Referência RCOS:** [§5.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3), [§5.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5)

> Define as regras do dinheiro compartilhado da comunidade: o que a tesouraria cobre, de onde vem a receita, quem pode gastar e até que limite, como se presta contas e os limites para reservas, risco, dívida e conflitos de interesses.

---

## Escopo da Tesouraria

*Cláusulas RCOS: [5.3.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.1), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

_<Defina quais contas são a tesouraria da comunidade — endereços específicos de carteira, contas bancárias, etc. Declare que qualquer nova conta de tesouraria DEVE ser declarada e aprovada por uma decisão Estratégica antes de receber recursos. Declare que fundos pessoais usados para cobrir custos operacionais não são da tesouraria e não geram nenhum direito de reembolso pela comunidade.>_

## Fontes de Receita

*Cláusulas RCOS: [5.3.2](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.2), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

_<Liste as fontes de receita atuais, ou declare que não há nenhuma. Faça referência à seção Interfaces de Receita Externa no Protocolo de Economia Interna.>_

## Autoridade de Gastos

*Cláusulas RCOS: [5.3.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.3), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4), [5.7.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.7.1)*

| Valor | Tipo de Decisão | Órgão Autorizado | Mecanismo | Escalonamento |
|---:|---|---|---|---|
| _<Até o limite delegado (ex.: R$ X)>_ | _<Operacional>_ | _<Pessoa Responsável pelas Finanças>_ | _<Delegado>_ | _<ex.: Membros Plenos em caso de contestação>_ |
| _<Qualquer valor acima do limite delegado>_ | _<Estratégica>_ | _<Membros Plenos>_ | _<Votação>_ | _<...>_ |
| _<Contratos plurianuais, dívidas ou obrigações financeiras estruturais>_ | _<Constitucional>_ | _<Membros Plenos>_ | _<Supermaioria + ratificação>_ | _<...>_ |

- **Registro:** _<o que é registrado para cada pagamento (valor, finalidade, aprovação, comprovante), por quem e em que prazo.>_

## Transparência e Prestação de Contas

*Cláusulas RCOS: [5.3.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.4), [5.3.5](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.5), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4), [5.6.1](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.6.1)*

- Saldos, receitas, gastos, obrigações e compromissos são visíveis por padrão para todos os membros.
- _<Tesouraria principal (ex.: multi-sig Safe): todos os membros têm, no mínimo, acesso de leitura; visibilidade em tempo real.>_
- _<Outras contas declaradas: acesso direto de leitura para múltiplos usuários, se houver suporte; caso contrário, resumo periódico de saldo e transações.>_
- _<Todas as decisões de gasto fazem referência ao registro de governança vinculado (ID da votação ou registro de decisão delegada).>_
- **Exceções:** _<o que não é visível, por quê e até quando; ou "nenhuma".>_ Toda exceção tem um motivo e uma data de término e nunca impede os membros de verificar se estas regras são cumpridas.

## Restrições de Reserva, Risco e Dívida

*Cláusulas RCOS: [5.3.6](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.3.6), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

- **Dívida:** _<permitida apenas via decisão Constitucional; limite máximo.>_
- **Obrigações de longo prazo:** _<contratos plurianuais e custos recorrentes permitidos apenas via decisão Constitucional.>_
- **Reserva de contingência:** _<meta de reserva, ou declare que ainda não está definida.>_
- **Instrumentos fora da tesouraria:** _<empréstimos, investimentos, garantias apenas via decisão Constitucional.>_

## Regras de Conflito de Interesses

*Cláusulas RCOS: [5.4.3](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.4.3), [5.5.4](https://rcos.ecohubs.community/pt-br/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

- _<Quem solicita NÃO DEVE aprovar suas próprias solicitações de gasto.>_
- _<Membros com interesse financeiro direto em uma decisão de gasto ou de compra devem declará-lo e abster-se.>_
- _<Quem ocupa cargo na tesouraria NÃO DEVE autorizar gastos unilaterais acima do limite delegado.>_

---

## Registro de Ratificação

- **Adotado em:** <AAAA-MM-DD>
- **Tipo de decisão:** Estratégica
- **Versão:** <versão>
- **Registro de decisão:** <link para o registro de decisão>
