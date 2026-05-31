# Registro de Testes de Software

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>, <a href="8-Plano de Testes de Software.md"> Plano de Testes de Software</a>

Para cada caso de teste definido no Plano de Testes de Software, realize o registro das evidências dos testes feitos na aplicação pela equipe, que comprovem que o critério de êxito foi alcançado (ou não!!!). Para isso, utilize uma ferramenta de captura de tela que mostre cada um dos casos de teste definidos (obs.: cada caso de teste deverá possuir um vídeo do tipo _screencast_ para caracterizar uma evidência do referido caso).

| **Caso de Teste** 	| **CT01 – Cadastrar perfil** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 - A aplicação deve apresentar, na página principal de login ao clicar no botão "Cadastre-se aqui", a funcionalidade de cadastro de usuários, o usuário deve preencher seus dados pessoais nos campos obrigatórios, criando o "perfil de paciente".|
|Registro de evidência | https://github.com/user-attachments/assets/62696f8f-d0c9-4fd2-bf81-ee3da6544eb5 |

| **Caso de Teste** 	| **CT02 – Realizar login** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 - A aplicação deve permitir que um usuário previamente cadastrado faça login, através do seu "Número de usuário" e "Senha". |
|Registro de evidência | https://github.com/user-attachments/assets/87973472-40ab-46e5-9cb7-bc1bd51fcf7f |

| **Caso de Teste** 	| **CT03 – Busca e Visualização de Médico no Catálogo** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-002 - O aplicativo deve permitir que o usuário visualize e navegue pelo catálogo de médicos disponível na tela inicial do aplicativo. Esse catálogo deve apresentar os profissionais em formato de cartões, contendo informações como foto, especialidade, nota de avaliação, preço ou convênio aceito e disponibilidade. Além disso, o usuário deve poder pesquisar médicos por nome ou especialidade, aplicar filtros por especialidade e localização. |
|Registro de evidência | https://youtu.be/EiwAKp7BQWk |

| **Caso de Teste** 	| **CT04 – Visualisão de Perfil Médico** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-003 - O sistema deve permitir que o usuário acesse uma página de detalhes de cada médico selecionado no catálogo. Essa página deve apresentar informações organizadas em abas, incluindo dados sobre o profissional, agenda ou calendário de disponibilidade e localização de atendimento. Também devem ser exibidos recursos visuais e informativos complementares, como galeria de fotos e seção de perguntas frequentes. A página do médico deve ainda disponibilizar um botão de ação que direcione o usuário para o fluxo de agendamento de consulta. |
|Registro de evidência | https://github.com/user-attachments/assets/6652bf56-d6e0-4c2d-b539-8573500e5e1e |

| **Caso de Teste** 	| **CT05 – Agendamento de consulta** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-004 -O sistema deve permitir que o usuário realize o agendamento de uma consulta médica a partir do perfil de um profissional. O fluxo de agendamento pode ser exibido em uma nova tela ou em formato de modal, contendo um calendário com dias indisponíveis e horários disponíveis para seleção. Após a escolha da data e do horário, o usuário deverá preencher um formulário com informações complementares, como nome do paciente, seleção do convênio, confirmação sobre ser ou não a primeira consulta e campo para observações adicionais. |
|Registro de evidência | https://github.com/user-attachments/assets/fdfec7a9-c52a-471b-a326-577c6364b1d4 |

| **Caso de Teste** 	| **CT06 – Visualizar prescrições e documentos médicos** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-006 - O sistema deve permitir que o usuário visualize prescrições e documentos relacionados às consultas já realizadas. As prescrições devem ser apresentadas em formato de lista, com indicação de qual consulta originou cada receita ou documento. O sistema também deve permitir a abertura de arquivos em formatos visuais, como imagem ou PDF, simulando a experiência de leitura do documento dentro do aplicativo. Além disso, devem existir opções simuladas para compartilhamento ou download dos arquivos, bem como um mecanismo de busca para localizar prescrições específicas. |
|Registro de evidência | https://github.com/user-attachments/assets/a1577e50-16a8-49f7-b6b9-0b62b330016b |

| **Caso de Teste** 	| **CT07 –  Visualizar, filtrar e acompanhar detalhes das consultas** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
|Registro de evidência |   https://github.com/user-attachments/assets/5f0580af-118d-49fd-a86f-e08f57a92638 |

| **Caso de Teste** 	| **CT08 –  Reagendar uma consulta ativa** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
|Registro de evidência | https://github.com/user-attachments/assets/ea1dee32-4fef-444e-899d-2bed5a9808ab |

| **Caso de Teste** 	| **CT09 –  Cancelar uma consulta ativa** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
|Registro de evidência |  https://github.com/user-attachments/assets/f2ffffff-ad71-4068-a0a3-ecbfd4b89f7f |
