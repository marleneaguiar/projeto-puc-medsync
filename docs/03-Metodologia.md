
# Metodologia

A metodologia adotada pelo grupo é baseada em práticas ágeis, com foco em organização incremental do desenvolvimento e colaboração contínua entre os membros da equipe.
O projeto é desenvolvido utilizando uma abordagem iterativa, na qual as funcionalidades são implementadas em ciclos curtos, permitindo validações frequentes e ajustes ao longo do processo.
A equipe utiliza ferramentas integradas para comunicação, versionamento de código e prototipação de interfaces, garantindo alinhamento entre os membros e rastreabilidade das atividades.

A gestão do código fonte é realizada por meio do GitHub, utilizando uma estratégia de branches para organização do desenvolvimento, enquanto a comunicação ocorre de forma assíncrona via WhatsApp.

## Relação de Ambientes de Trabalho

A seguir, são apresentados os ambientes utilizados no desenvolvimento do projeto, juntamente com suas plataformas e respectivos propósitos:

| Ambiente           | Plataforma             | Link de Acesso              | Propósito                                      |
|--------------------|------------------------|------------------------------|-----------------------------------------------|
| Desenvolvimento    | Expo (React Native)    | https://expo.dev/            | Desenvolvimento e execução do aplicativo mobile |
| Editor de Código   | Visual Studio Code     | https://code.visualstudio.com/ | Escrita e manutenção do código fonte         |
| Versionamento      | GitHub                 | https://github.com/          | Controle de versão e gestão do código         |
| Prototipação       | Figma                  | https://www.figma.com/       | Criação das interfaces e wireframes           |
| Comunicação        | WhatsApp               | https://www.whatsapp.com/    | Comunicação entre os membros da equipe        |


## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o Git, com o GitHub sendo utilizado para hospedagem do repositório e gerenciamento do fluxo de desenvolvimento.

O projeto segue uma estratégia de versionamento baseada em branches, organizada da seguinte forma:

- **main**: contém a versão estável do sistema, pronta para entrega  
- **develop**: utilizada para integração das funcionalidades em desenvolvimento  
- **feature**: branches criadas a partir da develop para desenvolvimento de novas funcionalidades  

Cada nova funcionalidade é desenvolvida em uma branch própria (feature), sendo posteriormente integrada à branch develop por meio de pull requests. Após validação, as alterações são promovidas para a branch main.

Os commits seguem uma padronização descritiva, indicando claramente a alteração realizada (ex: feat: adiciona tela de login, fix: corrige validação de formulário).

A integração entre branches é realizada por meio de pull requests, permitindo revisão de código antes da incorporação das alterações.

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe utiliza metodologias ágeis, tendo escolhido o Scrum como base para definição do processo de desenvolvimento. A equipe está organizada da seguinte maneira:

* Scrum Master: Bruno Regis Borges da Costa Netto;
* Product Owner: Marlene Laysa Souza de Aguiar Braga;
* Equipe de Desenvolvimento: Ariel Nascimento, Bruno Regis, Graziele Lustosa, Marlene Aguiar, Luan Rodrigues, Paula Machado;
* Equipe de Design: Simone Nogueira: Graziele Lustosa, Paula Machado;

### Processo

O desenvolvimento do projeto foi conduzido com base no framework ágil Scrum, adaptado à realidade do grupo.

O trabalho está organizado em sprints, nas quais são definidos os objetivos e tarefas a serem entregues. No início de cada sprint, onde as funcionalidades são discutidas e priorizadas.

As atividades foram gerenciadas utilizando o GitHub Projects, permitindo a visualização do fluxo de trabalho por meio de um quadro Kanban, com colunas como:
* Backlog
* Em desenvolvimento
* Concluído

As tarefas são registradas como issues no GitHub, contendo descrição e responsáveis, facilitando o acompanhamento do progresso e a divisão do trabalho.

### Ferramentas

As ferramentas empregadas no projeto são:
- **Editor de código**: Visual Studio Code
- **Ambiente de desenvolvimento mobile**: Expo (React Native)
- **Ferramentas de comunicação**: WhatsApp
- **Ferramentas de design de interface (wireframing)**: Figma

O Visual Studio Code foi utilizado como editor de código por oferecer suporte eficiente ao desenvolvimento com JavaScript/TypeScript e integração com o ecossistema do React Native.

O Expo foi utilizado como ambiente de desenvolvimento para aplicações mobile em React Native, permitindo a execução e testes do aplicativo de forma simplificada, sem a necessidade de configuração complexa de ambientes nativos (Android/iOS). Isso acelerou o desenvolvimento e facilitou a validação das funcionalidades.

O WhatsApp foi utilizado como principal ferramenta de comunicação devido à sua praticidade e rapidez na troca de informações entre os membros da equipe, facilitando alinhamentos ao longo do projeto.

O Figma foi utilizado para criação de protótipos e definição das interfaces do sistema, permitindo validar a experiência do usuário antes da implementação e reduzir retrabalho.
