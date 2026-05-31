# Plano de Testes de Software

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>

Apresente os cenários de testes utilizados na realização dos testes da sua aplicação. Escolha cenários de testes que demonstrem os requisitos sendo satisfeitos.

Não deixe de enumerar os casos de teste de forma sequencial e de garantir que o(s) requisito(s) associado(s) a cada um deles está(ão) correto(s) - de acordo com o que foi definido na seção "2 - Especificação do Projeto". 

Por exemplo:
 
| **Caso de Teste** 	| **CT01 – Cadastrar perfil** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 - A aplicação deve apresentar, na página de login com o acesso pelo botão "Cadastre-se aqui", a funcionalidade de cadastro de usuários para que esses consigam criar e gerenciar seu perfil de paciente com os seus dados pessoais. |
| Objetivo do Teste 	| Verificar se o usuário consegue se cadastrar na aplicação. |
| Passos 	| - Acessar o navegador na página de Login <br> -  Clicar no botão "Cadastre-se aqui" <br> - Preencher os campos obrigatórios (nome completo, CPF, Data de Nascimento, e-mail, endereço, complemeto, CEP, Telefone, senha, confirmação de senha) <br> - Clicar em "Cadastrar" |
|Critério de Êxito | - O cadastro foi realizado com sucesso. |
|  	|  	|
| **Caso de Teste** 	| **CT02 – Efetuar login**	|
|Requisito Associado | RF-001	- A aplicação deve possuir opção de fazer login, sendo o login o número de usuário e senha. |
| Objetivo do Teste 	| Verificar se o usuário consegue realizar login após clicar no botão "Entrar". |
| Passos 	| - Acessar o navegador <br> - Preencher o campo do "Número de usuário" <br> - Preencher o campo da "Senha" <br> - Clicar no botão "Entrar"|
|Critério de Êxito | - O login foi realizado com sucesso. |
|  	|  	|
| **Caso de Teste** 	| **CT03 – Buscar médico no catálogo**	|
|Requisito Associado | RF-002	- O aplicativo deve permitir que o usuário visualize e navegue pelo catálogo de médicos disponível na tela inicial do aplicativo. Esse catálogo deve apresentar os profissionais em formato de cartões, contendo informações como foto, especialidade, nota de avaliação, preço ou convênio aceito e disponibilidade. Além disso, o usuário deve poder pesquisar médicos por nome ou especialidade, aplicar filtros por especialidade e localização. |
| Objetivo do Teste 	| Verificar se o usuário consegue visualizar os médicos disponíveis e suas informações, buscar por um médico - nome - . |
| Passos 	| - Rodar o projeto <br> - A página em questão é o arquivo: CatalogScreen <br> - Clicar no input "Buscar médico" <br> - Digitar o nome do médico no teclado mobile |
|Critério de Êxito | - Ao buscar o nome do médico o usuário pode visualizar o resultado da busca. |
|  	|  	|
| **Caso de Teste** 	| **CT04 – Visualizar Informações médicas**	|
|Requisito Associado | RF-003	- O sistema deve permitir que o usuário acesse uma página de detalhes de cada médico selecionado no catálogo. Essa página deve apresentar informações organizadas em abas, incluindo dados sobre o profissional, agenda ou calendário de disponibilidade e localização de atendimento. Também devem ser exibidos recursos visuais e informativos complementares, como galeria de fotos e seção de perguntas frequentes. A página do médico deve ainda disponibilizar um botão de ação que direcione o usuário para o fluxo de agendamento de consulta. |
| Objetivo do Teste 	| Verificar se o usuário consegue visualizar o perfil médico correspondente e suas informações. |
| Passos 	| - Rodar o projeto <br> - A partir da página buscar médico, clique em um card <br> - Dentro do perfil médico, abra os cards <br> - Verifique a persistencia de dados |
|Critério de Êxito | - Ao entrar em um card o usuário deve visualizar os dados correspondentes do médico selecionado. |
|  	|  	|
| **Caso de Teste** 	| **CT05 – Agendar consulta**	|
|Requisito Associado | RF-004	-O sistema deve permitir que o usuário realize o agendamento de uma consulta médica a partir do perfil de um profissional. O fluxo de agendamento pode ser exibido em uma nova tela ou em formato de modal, contendo um calendário com dias indisponíveis e horários disponíveis para seleção. Após a escolha da data e do horário, o usuário deverá preencher um formulário com informações complementares, como nome do paciente, seleção do convênio, confirmação sobre ser ou não a primeira consulta e campo para observações adicionais. |
| Objetivo do Teste 	| Checar o funcionamento do formulário e confirmar a criação de um novo agendamento de consulta vínculado ao médico escolhido e o usuário logado. |
| Passos 	| - Clicar no botão "Novo Agendamento" na página do profissional <br> - Selecionar a data e avançar <br> - Selecionar um horário disponível e avançar <br> - Preencher os campos do formulário e avançar <br> - Confirmar os dados preenchidos e clicar no botão confirmar <br> - Ir até a listagem de agendamentos e confirmar o agendamento |
|Critério de Êxito | - A sequência de passos de agendamento deve funcionar, os dados preenchidos devem condizer com a confirmação, e ao confirmar o agendamento deve aparecer na listagem. |
|   |   |
| **Caso de Teste**  | **CT06 – Visualizar prescrições e documentos médicos** |
|Requisito Associado | RF-006 - O sistema deve permitir que o usuário visualize prescrições e documentos relacionados às consultas já realizadas. As prescrições devem ser apresentadas em formato de lista, com indicação de qual consulta originou cada receita ou documento. O sistema também deve permitir a abertura de arquivos em formatos visuais, como imagem ou PDF, simulando a experiência de leitura do documento dentro do aplicativo. Além disso, devem existir opções simuladas para compartilhamento ou download dos arquivos, bem como um mecanismo de busca para localizar prescrições específicas. |
| Objetivo do Teste | Verificar se o usuário consegue visualizar prescrições médicas, pesquisar documentos específicos e abrir arquivos relacionados às consultas realizadas. |
| Passos  | - Acessar a tela “Prescrições e documentos” <br> - Visualizar a listagem de prescrições disponíveis <br> - Utilizar o campo de busca para localizar uma prescrição específica <br> - Clicar no botão “Ver documento” de uma prescrição <br> - Visualizar o arquivo em formato de imagem ou PDF |
|Critério de Êxito | - O usuário consegue visualizar a lista de prescrições e documentos, realizar buscas e abrir corretamente os arquivos relacionados às consultas realizadas. |
|   |   |
| **Caso de Teste**  | **CT07 – Visualizar, filtrar e acompanhar detalhes das consultas** |
|Requisito Associado | RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
| Objetivo do Teste | Validar o fluxo completo de visualização e filtragem: alternar entre as abas para verificar a filtragem correta dos cartões e acessar a tela de detalhes para conferir a timeline de evolução do status e os botões disponíveis. |
| Passos  | - Rodar o projeto <br> - Acessar a tela "Minhas Consultas" (Símbolo de calendário) pelo menu de navegação inferior <br> - Visualizar a lista padrão ("Próximas") <br> - Alternar para as abas "Passadas" e "Canceladas" para verificar o filtro <br> - Retornar à aba "Próximas" e clicar em "Ver Detalhes" de um cartão <br> - Verificar se a tela de detalhes abre com a timeline "Evolução do Status" correspondente e visualizar se os botões de "Reagendar" e "Cancelar" estão presentes. <br> - Retornar, acessar a aba "Passadas", abrir os detalhes de uma consulta realizada e visualizar a timeline completa, certificando-se de que os botões de ação não estão presentes.|
|Critério de Êxito | - A filtragem das abas deve ocorrer corretamente. Na tela de detalhes, a timeline deve corresponder ao status, e os botões de ação devem aparecer apenas nas consultas "Próximas" (ocultos nas "Passadas"). Por fim, as consultas "Canceladas" não devem exibir o botão "Ver Detalhes". |
|   |   |
| **Caso de Teste**  | **CT08 – Reagendar uma consulta ativa** |
|Requisito Associado | RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
| Objetivo do Teste | Validar o fluxo completo de reagendamento de uma consulta através do modal, garantindo que as novas informações de data e horário sejam salvas no estado do aplicativo e refletidas instantaneamente no cartão da lista de consultas "Próximas |
| Passos  | - Rodar o projeto <br> - Acessar a tela "Minhas Consultas" (Símbolo de calendário) pelo menu de navegação inferior <br> - Visualizar a lista padrão ("Próximas") <br> - Clicar no botão "Ver Detalhes" de um dos cartões de consulta <br> - Na tela de Detalhes, clicar no botão "Reagendar" para abrir o modal <br> - Selecionar uma nova data e um novo horário no formulário do modal <br> - Apertar o botão "Confirmar reagendamento" <br> - Observar o retorno automático para a tela "Minhas Consultas" (aba "Próximas") e verificar os dados do cartão alterado|
|Critério de Êxito | - O modal deve abrir e fechar corretamente sem travar a tela. Após a confirmação, o aplicativo deve retornar à tela principal e o cartão da consulta alvo deve exibir imediatamente a nova data e o novo horário escolhidos, mantendo-se visível na aba "Próximas". |
|   |   |
| **Caso de Teste**  | **CT09 – Cancelar uma consulta ativa** |
|Requisito Associado | RF-005 - O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento. |
| Objetivo do Teste | Validar o fluxo de cancelamento de uma consulta através do modal de confirmação, assegurando que o status seja atualizado dinamicamente e que o cartão seja realocado da aba "Próximas" para a aba "Canceladas". |
| Passos  | - Rodar o projeto <br> - Acessar a tela "Minhas Consultas" (Símbolo de calendário) pelo menu de navegação inferior <br> - Visualizar a lista padrão ("Próximas") e identificar uma consulta para teste <br> - Clicar no botão "Ver Detalhes" do cartão escolhido <br> - Na tela de Detalhes, clicar no botão "Cancelar" para abrir o modal de confirmação <br> - Confirmar a intenção de cancelamento no modal <br> - Observar o retorno automático para a tela de listagem e verificar que o cartão não está mais na aba "Próximas" <br> - Navegar até a aba "Canceladas" e buscar pelo cartão da consulta recém-cancelada|
|Critério de Êxito | - O modal de cancelamento deve processar a ação e fechar corretamente. A consulta alvo deve desaparecer imediatamente da aba "Próximas" e aparecer na aba "Canceladas". |

 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
