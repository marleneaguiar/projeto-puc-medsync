
# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).

 Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a>.

## Diagrama de Fluxo

<img width="679" height="478" alt="diagrama de fluxo" src="https://github.com/user-attachments/assets/601cd0ef-bd7e-4371-9ce7-10d8c71d0ec7" />


## Wireframes

### RF-01 Cadastro e Login de Usuário
O sistema deve permitir que o usuário acesse o aplicativo por meio de funcionalidades de entrada e identificação. Esse requisito contempla a tela de login com validação dos campos informados, a tela de cadastro de novo usuário com validações e aplicação de máscara em campos como telefone e CPF opcional, o fluxo de recuperação de senha de forma simulada e a apresentação de um onboarding inicial composto por três telas em formato de carrossel.

![Image](https://github.com/user-attachments/assets/941a38ee-5eec-469d-b4ff-eefa2b58eb66)

### RF-02 Catálogo de Médicos
O sistema deve permitir que o usuário visualize e navegue pelo catálogo de médicos disponível na tela inicial do aplicativo. Esse catálogo deve apresentar os profissionais em formato de cartões, contendo informações como foto, especialidade, nota de avaliação, preço ou convênio aceito e disponibilidade. Além disso, o usuário deve poder pesquisar médicos por nome ou especialidade, aplicar filtros por especialidade e localização, ordenar os resultados por menor ou maior preço e visualizar uma seção com os médicos acessados recentemente.

<img width="288" height="640" alt="Frame 2 from Figma" src="https://github.com/user-attachments/assets/42439ddd-2867-4c8a-9202-23f4a814f2e6" />
<img width="288" height="640" alt="Frame 3 from Figma" src="https://github.com/user-attachments/assets/dbdfdbc7-f017-4fa3-ab0c-60e13990b3f8" />


### RF-03 Perfil Médico
O sistema deve permitir que o usuário acesse uma página de detalhes de cada médico selecionado no catálogo. Essa página deve apresentar informações organizadas em abas, incluindo dados sobre o profissional, agenda ou calendário de disponibilidade e localização de atendimento. Também devem ser exibidos recursos visuais e informativos complementares, como galeria de fotos e seção de perguntas frequentes. A página do médico deve ainda disponibilizar um botão de ação que direcione o usuário para o fluxo de agendamento de consulta.

<img width="2000" height="700" alt="Image" src="https://github.com/user-attachments/assets/06efc877-e0d8-41ea-a118-a4105698e668" />

### RF-04 Agendamento 
O sistema deve permitir que o usuário realize o agendamento de uma consulta médica a partir do perfil de um profissional. O fluxo de agendamento pode ser exibido em uma nova tela ou em formato de modal, contendo um calendário com dias indisponíveis e horários disponíveis para seleção. Após a escolha da data e do horário, o usuário deverá preencher um formulário com informações complementares, como nome do paciente, seleção do convênio, confirmação sobre ser ou não a primeira consulta e campo para observações adicionais.


<img width="288" height="640" alt="Image" src="https://github.com/user-attachments/assets/4e61dbe0-f29e-4161-87b7-c92c3c95c57b" />
<img width="288" height="640" alt="Image" src="https://github.com/user-attachments/assets/8856c229-3c98-4e50-ad0e-69c75bc13d10" />
<img width="288" height="640" alt="Image" src="https://github.com/user-attachments/assets/3b7ffd75-42c4-40fc-a74f-07eb273c3d27" />
<img width="288" height="640" alt="Image" src="https://github.com/user-attachments/assets/41b1fd67-01db-4b09-b589-3fbdd355ec7b" />


### RF-05 Gerenciamento das consultas do usuário
O sistema deve permitir que o usuário acompanhe suas consultas já registradas no aplicativo em diferentes estados. Para isso, a funcionalidade deve apresentar abas separadas entre consultas próximas, passadas e canceladas. Cada consulta deve ser exibida em um cartão com informações como status, local, médico responsável e data e horário marcados. Ao acessar os detalhes de uma consulta, o usuário deve visualizar uma timeline representando sua evolução de status, como agendada, confirmada e realizada. Para consultas ativas, o sistema também deve permitir ações de reagendamento ou cancelamento.

<img width="360" height="800" alt="Minhas consultas - Próximas" src="https://github.com/user-attachments/assets/5314d883-7102-4f13-8468-9c57eb026105" />
<img width="360" height="800" alt="Minhas consultas - Detalhes" src="https://github.com/user-attachments/assets/1c31975b-e012-4496-a3ca-2668fc636dd3" />
<img width="360" height="800" alt="Minhas consultas - Reagendar" src="https://github.com/user-attachments/assets/0d660f0c-f71d-4302-a7b1-859ef5341a12" />
<img width="360" height="800" alt="Minhas consultas - cancelar" src="https://github.com/user-attachments/assets/4037204e-137c-4f51-aa38-b00c08572d91" />
<img width="360" height="800" alt="Minhas consultas - Passadas" src="https://github.com/user-attachments/assets/5a0e1a6f-fac0-4656-a659-cd669d2f196a" />
<img width="360" height="800" alt="Minhas consultas - Avaliar" src="https://github.com/user-attachments/assets/5af24002-edca-48f2-ae04-b13ddad3a693" />
<img width="360" height="800" alt="Minhas consultas - Canceladas" src="https://github.com/user-attachments/assets/6f1201fd-a260-4bb8-b342-30b35171be71" />


### RF-06 Consulta de prescrições e documentos médicos
O sistema deve permitir que o usuário visualize prescrições e documentos relacionados às consultas já realizadas. As prescrições devem ser apresentadas em formato de lista, com indicação de qual consulta originou cada receita ou documento. O sistema também deve permitir a abertura de arquivos em formatos visuais, como imagem ou PDF, simulando a experiência de leitura do documento dentro do aplicativo. Além disso, devem existir opções simuladas para compartilhamento ou download dos arquivos, bem como um mecanismo de busca para localizar prescrições específicas.

<p align="center">
  <img src="https://github.com/user-attachments/assets/101799c4-cea2-4ea3-8f4e-ae5a7c495d14" style="width: 248px; vertical-align: top;" />
  <img src="https://github.com/user-attachments/assets/d281c49e-86a7-43c5-9412-d87aed1d23a6" style="width: 245px; vertical-align: top;" />
  <img src="https://github.com/user-attachments/assets/a0247890-d2ab-4457-bd59-4200b2738099" style="width: 252px; vertical-align: top;" />
</p>

