# Plano de Testes de Usabilidade

## Definição do(s) objetivo(s)

Os testes de usabilidade do aplicativo Medsync têm como foco avaliar a qualidade da interface e a experiência do usuário ao interagir com as funcionalidades essenciais do sistema, validadas através dos requisitos funcionais mapeados. Os objetivos são:
- Avaliar a fluidez e a clareza do processo de entrada no aplicativo, verificando se os usuários conseguem realizar o cadastro e entender o onboarding inicial sem dificuldades.
- Verificar se os usuários conseguem navegar pelo catálogo de médicos, utilizar os filtros de busca e compreender as informações detalhadas nos perfis dos profissionais.
- Testar a acessibilidade e a eficiência na localização, visualização e leitura de prescrições e documentos médicos anexados às consultas passadas.
- Identificar barreiras gerais de navegação e testar a usabilidade para perfis de diferentes idades e níveis de familiaridade com a tecnologia.

## Seleção dos participantes

Para garantir que o teste reflita o uso real do sistema, foram selecionados 5 participantes que representam o público-alvo (pacientes em busca de facilidade no agendamento médico):

- Usuário 1: 46 anos, nível básico incompleto, conhecimento básico em tecnologia.
- Usuário 2: 19 anos, nível superior incompleto, conhecimento avançado em tecnologia.
- Usuário 3: 70 anos, nível básico incompleto, conhecimento básico em tecnologia.
- Usuário 4: 23 anos, nível superior completo, conhecimento avançado em tecnologia.
- Usuário 5: 28 anos, nível superior completo, conhecimento intermediário em tecnologia.

## Definição de cenários de teste

**Cenário 1: Busca e Agendamento de Consulta**

**Objetivo:** Avaliar a facilidade do usuário em localizar um especialista no catálogo e concluir o fluxo de agendamento.

**Contexto:** O usuário está sentindo dores nas costas e precisa marcar uma consulta com um ortopedista o mais rápido possível através do aplicativo.

**Tarefa(s):** 
- Acessar a tela inicial (Catálogo).
- Utilizar a barra de pesquisa ou filtros para encontrar um "Ortopedista".
- Acessar o perfil do médico escolhido e clicar em "Novo Agendamento".
- Selecionar uma data e horário disponíveis.
- Preencher os dados extras e confirmar o agendamento.

**Critério(s) de Sucesso(s):**
- O usuário consegue localizar o médico correto, escolher o horário e visualizar a tela de confirmação do agendamento em menos de 3 minutos, sem precisar de ajuda.
--------------------------------------------------------------------------------------------------------------------------------------------------------------------
**Cenário 2: Localização e Reagendamento de Consulta**

**Objetivo:** Medir a eficiência da navegação na aba de consultas e o uso do modal de reagendamento.

**Contexto:** O usuário teve um imprevisto no trabalho e não poderá comparecer à sua consulta agendada para a próxima semana. Ele precisa alterar a data.

**Tarefa(s):** 
- Acessar a aba "Minhas Consultas" no menu inferior.
- Na aba "Próximas", identificar a consulta ativa e clicar em "Ver Detalhes".
- Clicar no botão "Reagendar".
- Escolher uma nova data e horário no modal e confirmar.

**Critério(s) de Sucesso(s):**
- O usuário encontra a aba correta rapidamente, compreende o funcionamento do modal e altera a data com sucesso.
--------------------------------------------------------------------------------------------------------------------------------------------------------------------
**Cenário 3: Cancelamento de Consulta Ativa**

**Objetivo:** Avaliar a clareza das opções de cancelamento e se o usuário percebe a mudança de status do sistema.

**Contexto:** O usuário marcou um clínico geral, mas acabou melhorando dos sintomas e decidiu cancelar a consulta para não pagar a taxa.

**Tarefa(s):** 
- Acessar "Minhas Consultas".
- Abrir os detalhes da consulta que deseja cancelar.
- Clicar em "Cancelar" e confirmar a ação no modal.
- Navegar até a aba "Canceladas" para confirmar se a consulta foi movida para lá.

**Critério(s) de Sucesso(s):**
- O usuário cancela a consulta sem confusão e entende que precisa verificar a aba "Canceladas" para confirmar a exclusão.

  --------------------------------------------------------------------------------------------------------------------------------------------------------------------
**Cenário 4: Visualisação de Informações Médicas**

**Objetivo:** Avaliar a facilidade do usuário de encontrar informações a partir do perfil de um Médico.

**Contexto:** O usuário gostou de um médico específico e quer encontrar informações sobre ele, para consultas futuras.

**Tarefa(s):** 
- Acessar "Pagina Inicial".
- Encontrar o médico de sua preferência.
- Clicar no card do médico escolhido, entrando em seu perfil.
- No perfil do Médico abra os cards correspondentes as informações procuradas.

**Critério(s) de Sucesso(s):**
- O usuário consegue encontrar com faclidade as informações de que precisa.
--------------------------------------------------------------------------------------------------------------------------------------------------------------------
**Cenário 5: Consulta de Prescrições e Documentos Médicos**

**Objetivo:** Avaliar a facilidade do usuário em localizar, visualizar e compreender prescrições e documentos médicos disponíveis no aplicativo.

**Contexto:** O usuário deseja consultar uma prescrição médica emitida anteriormente e acessar documentos relacionados ao seu histórico de atendimento de forma rápida e intuitiva.

**Tarefa(s):**

- Acessar a tela de prescrições e documentos médicos.
- Visualizar a lista de prescrições disponíveis.
- Utilizar o campo de busca para localizar uma prescrição específica.
- Abrir uma prescrição ou documento médico em formato PDF ou imagem.
- Navegar entre os documentos e retornar para a listagem principal.

**Critério(s) de Sucesso(s):**

- O usuário consegue localizar e abrir a prescrição ou documento desejado em até 3 minutos, sem necessidade de auxílio.


## Métodos de coleta de dados
Os testes foram realizados de forma remota e os usuários receberam previamente os cenários com as tarefas que deveriam executar no aplicativo. A coleta de dados ocorreu da seguinte forma:

- Métricas Quantitativas: A tela do aplicativo foi gravada durante a execução para contabilizar o tempo gasto, o número de cliques e a ocorrência de erros.

- Métricas Qualitativas (Feedback): Logo após as tarefas, registramos as dificuldades encontradas e o feedback sobre o que poderia ser melhorado na interface.

