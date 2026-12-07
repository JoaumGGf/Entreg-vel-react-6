# Poké Explorer — Buscador de Pokémon

## Sobre o projeto

O Poké Explorer é uma aplicação desenvolvida com React, Vite e Tailwind CSS que consome a API pública PokeAPI para pesquisar e apresentar informações sobre Pokémon.

O projeto tem como objetivo praticar a integração com APIs externas, operações assíncronas, gerenciamento de estados e tratamento de erros.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS 3
- Fetch API
- PokeAPI
- HTML

## Funcionalidades

- Pesquisa de Pokémon por nome ou ID.
- Carregamento automático de um Pokémon inicial.
- Exibição de imagens e características.
- Exibição de altura, peso, tipos e habilidades.
- Barras de atributos.
- Indicador de carregamento.
- Tratamento de erros de conexão.
- Tratamento de erros HTTP.
- Tratamento de Pokémon não encontrados.
- Botão para limpar a pesquisa.
- Botão para tentar novamente.
- Cancelamento de requisições anteriores.
- Interface responsiva.

## Estados da aplicação

- **Idle:** aguardando uma pesquisa.
- **Loading:** requisição em andamento.
- **Success:** dados encontrados com sucesso.
- **Error:** falha durante a requisição.
- **Empty:** Pokémon não encontrado.

## Componentes desenvolvidos

- **Header:** cabeçalho da aplicação.
- **Formulario:** entrada e pesquisa de dados.
- **PokemonCard:** apresentação das informações retornadas pela API.
- **Loading:** indicador de carregamento.
- **Error:** apresentação de mensagens de erro.
- **Empty:** tratamento de resultados não encontrados.
- **Footer:** rodapé da aplicação.
- **App:** gerenciamento dos estados e integração dos componentes.

## API utilizada

PokeAPI: https://pokeapi.co/

Endpoint utilizado: https://pokeapi.co/api/v2/pokemon/

## Como executar

1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Execute `npm run dev` para iniciar a aplicação.
4. Acesse o endereço disponibilizado pelo Vite.

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?

O useEffect permite executar efeitos colaterais após a renderização do componente, sendo adequado para buscar informações externas quando a aplicação é montada ou quando determinadas dependências são alteradas.

Sua utilização evita que requisições sejam executadas diretamente durante a renderização, o que poderia causar chamadas repetidas e comportamentos indesejados.

O array de dependências permite controlar quando o efeito será executado.

Entretanto, quando uma requisição depende diretamente de uma ação do usuário, como clicar em um botão de pesquisa, é mais adequado realizar a chamada dentro da função responsável pelo evento.

### Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?

O try/catch permite capturar exceções que ocorrem durante a execução de operações assíncronas, como falhas de conexão ou problemas na conversão dos dados retornados.

O fetch não gera automaticamente uma exceção quando recebe uma resposta HTTP com status 404 ou 500. Por isso, utilizamos response.ok para verificar se a requisição foi bem-sucedida.

Caso a resposta não seja válida, podemos utilizar throw new Error() para gerar uma exceção e tratá-la no bloco catch.

Também podemos verificar response.status para identificar situações específicas, como o erro 404, apresentando mensagens mais claras para o usuário.

Essas práticas tornam a aplicação mais resiliente, evitando falhas inesperadas e proporcionando feedback visual durante todas as etapas da requisição.

## Limitações

A aplicação depende de conexão com a internet e da disponibilidade da PokeAPI. Os dados não são armazenados em banco de dados.

Os nomes pesquisados devem corresponder aos identificadores utilizados pela API, normalmente em inglês.

## Objetivo de aprendizagem

Compreender o consumo de APIs públicas, operações assíncronas, gerenciamento de estados, tratamento de erros HTTP, utilização do useEffect e renderização condicional em React.
