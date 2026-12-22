## 1.Objetivo
- Adicionar um botão `detalhamento` que abre um modal de detalhe da tarefa com textarea, podendo adicionar informações adicionais

## 2.Requisitos
- Não é permitido adicionar um texto vazio
- Não é permitido adicionar um texto com espaços na frente e na parte final do texto
- O texto é salvo em formato de bullet points após adiciona-lo

## 3.Cenários

### 3.1 Acionando o botão detalhamento e criando um texto adicional

#### Dado
- Uma página com 3 tarefas 
#### Quando
- Acionado o botão de adicionar detalhes é exibido um modal com um campo de textarea e adicionado um texto
#### Então
- Será fechado e aberto o modal e a informação continua salva nele

### 3.2 Tentando adicionar um texto vazio no modal de detalhamento

#### Dado
- Uma página com 3 tarefas 
#### Quando 
- Acionado o botão de adicionar detalhes é exibido um modal com um campo de textarea e é adicionado um texto vazio e clicado no botão de adicionar
#### Então
- Será exibido uma mensagem de erro dizendo que "Não é possível adicionar um texto vazio".

### 3.3 Tentando adicionar um texto com espaços vazios na frente no modal de detalhamento

#### Dado
- Uma página com 3 tarefas 
#### Quando 
- Acionado o botão de adicionar detalhes é exibido um modal com um campo de textarea e é adicionado um texto com 10 espaços vazios antes de iniciar o texto e clicado no botão de adicionar
#### Então
- Será exibido uma mensagem de erro dizendo que "Não é possível adicionar um texto com espaços vazios no inicio ou no final do texto".
