# Mini-list

- Projeto em Angular realizado para fins de estudos

## O que o projeto faz?

- Adiciona em uma lista o item escrito na área de texto
- Lista os itens adicionados
- Mostra a mensagem "Adicione um item primeiro" quando a lista está vazia
- Remove um item específico

### App

- Componente mãe, apenas irá chamar os componentes filhos

### Adicionar

- Componente com o comportamento para adicionar o item escrito na área de texto

### Lista 

- Componente com o comportamento para remover um item específico e listar os itens da lista

### List Service

- Guarda uma lista com os itens que foram adicionados
- Método adicionar -> não permite que o texto adicionado seja vazio ou apenas com espaços
- Método remover -> remove apenas o item em que o botão foi acionado

## Como rodar?

- Clone o projeto utilizando o comando 

```bash
git clone https://github.com/Justi-Camila/estudos-angular.git
```

- Entre na pasta `mini-list` em `projeto-mini-list/mini-list`

- Instale as dependências com o comando

```bash
npm install
```

- Escreva no terminal o seguinte comando e acesse a url `http://localhost:4200/`

```bash
ng serve
```

## Aprendizado

- Cada pedaço do template leva consigo as variáveis e os métodos que ele usa
- Sempre verificar os imports dos itens adicionados
- NgModel utiliza o import `import { FormsModule } from '@angular/forms';`
- O Adicionar e Lista leem o mesmo service para que os dois compartilhem da mesma lista