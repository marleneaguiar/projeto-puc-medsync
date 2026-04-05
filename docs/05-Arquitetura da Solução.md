# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

![Image](https://github.com/user-attachments/assets/d11d8f85-c59c-4fa7-8605-0c0c69d1b9f4)

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Modelo ER

```mermaid
erDiagram
  CLINICA ||--o{ MEDICO : "(1,1) possui (0,N)"
  MEDICO ||--o{ AGENDA : "(1,1) possui (0,N)"
  AGENDA ||--o| CONSULTA : "(1,1) gera (0,1)"
  PACIENTE ||--o{ CONSULTA : "(1,1) realiza (0,N)"
  MEDICO ||--o{ CONSULTA : "(1,1) atende (0,N)"
  CONSULTA ||--o{ HISTORICO_STATUS : "(1,1) registra (0,N)"
  CONSULTA ||--o{ DOCUMENTO : "(1,1) anexa (0,N)"
  CONSULTA ||--o| AVALIACAO : "(1,1) recebe (0,1)"
  PACIENTE ||--o{ AVALIACAO : "(1,1) emite (0,N)"
```

## Esquema Relacional

<img width="1747" height="1972" alt="Image" src="https://github.com/user-attachments/assets/197ce373-0cfa-498a-b0f2-8c4241b13d61" />

## Modelo Físico

🔗 Arquivo disponível em: [medsync.sql](http://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t4-medsync/blob/main/src/banco/medsync.sql).

## Tecnologias Utilizadas

> **Figma:** Ferramenta online utilizada para prototipação e design das telas.

> **Visual Studio Code:** IDE gratuita de código aberto utilizada para desenvolvimento com Javascript Typescript e React Native.

> **Git e GitHub:** Ferramentas utilizadas para versionamento de código e colaboração em equipe.

> **React Native:**  React Native é um framework de código aberto criado pela Meta (anteriormente Facebook) que permite o desenvolvimento de aplicativos móveis nativos para iOS e Android utilizando JavaScript e a biblioteca React. 

> **JavaScript/TypeScript:** Linguagens de programação utilizadas, javascript é a base de tudo e typescript é um superconjunto do JS que adiciona tipagem estática.

> **JSON Server:** O JSON Server é uma ferramenta de código aberto que permite criar uma API REST falsa completa em segundos, sem a necessidade de programar o backend.

> **Expo:** O Expo é um framework e uma plataforma open-source construída sobre o React Native que simplifica o desenvolvimento, a build e o deploy de aplicativos nativos para Android, iOS e web usando uma única base de código em JavaScript ou TypeScript.

Esquema explicando como as tecnologias estão relacionadas:

<img width="1088" height="992" alt="Image" src="https://github.com/user-attachments/assets/34fe43ee-44c3-4961-8cf2-ca771569930e" />


## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
