# Plano de Testes de Software

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>

Apresente os cenários de testes utilizados na realização dos testes da sua aplicação. Escolha cenários de testes que demonstrem os requisitos sendo satisfeitos.

Não deixe de enumerar os casos de teste de forma sequencial e de garantir que o(s) requisito(s) associado(s) a cada um deles está(ão) correto(s) - de acordo com o que foi definido na seção "2 - Especificação do Projeto". 

Por exemplo:
 
| **Caso de Teste** 	| **CT01 – Cadastrar perfil** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-00X - A aplicação deve apresentar, na página principal, a funcionalidade de cadastro de usuários para que esses consigam criar e gerenciar seu perfil. |
| Objetivo do Teste 	| Verificar se o usuário consegue se cadastrar na aplicação. |
| Passos 	| - Acessar o navegador <br> - Informar o endereço do site https://adota-pet.herokuapp.com/src/index.html<br> - Clicar em "Criar conta" <br> - Preencher os campos obrigatórios (e-mail, nome, sobrenome, celular, CPF, senha, confirmação de senha) <br> - Aceitar os termos de uso <br> - Clicar em "Registrar" |
|Critério de Êxito | - O cadastro foi realizado com sucesso. |
|  	|  	|
| **Caso de Teste** 	| **CT02 – Efetuar login**	|
|Requisito Associado | RF-00Y	- A aplicação deve possuir opção de fazer login, sendo o login o endereço de e-mail. |
| Objetivo do Teste 	| Verificar se o usuário consegue realizar login. |
| Passos 	| - Acessar o navegador <br> - Informar o endereço do site https://adota-pet.herokuapp.com/src/index.html<br> - Clicar no botão "Entrar" <br> - Preencher o campo de e-mail <br> - Preencher o campo da senha <br> - Clicar em "Login" |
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


 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
