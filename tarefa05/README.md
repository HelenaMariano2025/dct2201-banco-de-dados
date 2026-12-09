# Tarefa 05 — Acesso a Banco de Dados: Driver e ORM

## Objetivo

Comparar duas formas de acesso a um banco de dados relacional: acesso direto utilizando um driver e acesso por meio de um ORM (Object-Relational Mapping).

O experimento utiliza o banco de dados `biblioteca`, com as tabelas `autores` e `livros`, relacionadas em uma associação de um para muitos (1:N).

## Tecnologias utilizadas

- Node.js
- MariaDB
- mysql2
- Prisma ORM 6
- dotenv

## Estrutura do projeto

```text
tarefa05/
├── config/
│   └── conexao.js
├── driver-direto/
│   ├── inserir-dados.js
│   └── consultar-livros.js
├── orm-prisma/
│   ├── conexao.js
│   ├── inserir-dados.js
│   └── consultar-livros.js
├── prisma/
│   └── schema.prisma
├── .env
├── package.json
└── README.md
```

## Configuração do ambiente

### 1. Pré-requisitos

- Node.js instalado.
- Docker e Docker Compose.
- Banco de dados `biblioteca` criado, com as tabelas `autores` e `livros`.

### 2. Instalação das dependências

Dentro da pasta `tarefa05`, execute:

```bash
npm install
```

### 3. Configuração das variáveis de ambiente

Crie o arquivo `.env` na pasta `tarefa05`, utilizando suas próprias credenciais:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=biblioteca

DATABASE_URL="mysql://root:sua_senha@127.0.0.1:3307/biblioteca"
```

Caso a senha possua caracteres especiais, eles devem ser codificados na URL de conexão.

O arquivo `.env` não deve ser versionado.

### 4. Geração do Prisma Client

Execute:

```bash
npx prisma generate
```

## Parte A — Acesso direto com driver

Foi utilizado o pacote `mysql2` para estabelecer a conexão com o MariaDB e executar comandos SQL diretamente.

### Inserção de dados

O arquivo `driver-direto/inserir-dados.js` realiza a inserção de um autor e de um livro utilizando consultas parametrizadas.

Os valores são enviados separadamente da instrução SQL, utilizando parâmetros `?`.

### Consulta de dados

O arquivo `driver-direto/consultar-livros.js` utiliza `INNER JOIN` para recuperar os livros juntamente com os nomes de seus autores.

### Execução

```bash
npm run driver:inserir
npm run driver:consultar
```

## Parte B — Acesso com ORM (Prisma)

Foi utilizado o Prisma ORM para mapear as tabelas existentes e representar o relacionamento entre autores e livros.

O mapeamento foi definido em `prisma/schema.prisma`, utilizando os modelos `Autor` e `Livro`.

- Um autor pode possuir vários livros.
- Um livro pode estar associado a um autor.

### Inserção de dados

O arquivo `orm-prisma/inserir-dados.js` utiliza `prisma.autor.create()` para cadastrar um autor e seu livro relacionado em uma única operação.

### Eager Loading

O arquivo `orm-prisma/consultar-livros.js` utiliza `findMany()` com `include: { livros: true }` para recuperar os autores e seus livros relacionados.

Essa estratégia realiza o carregamento antecipado dos relacionamentos e evita o problema N+1, no qual seriam executadas consultas individuais para buscar os livros de cada autor.

### Log das consultas SQL

A configuração do Prisma Client habilita os registros de consultas SQL:

```javascript
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error']
});
```

Durante a execução, foi possível observar duas consultas principais no Eager Loading:

1. Uma consulta para recuperar os autores.
2. Outra consulta para recuperar os livros relacionados, utilizando `WHERE autor_id IN (...)`.

Assim, os livros são carregados em lote, sem uma consulta individual para cada autor.

### Execução

```bash
npm run orm:inserir
npm run orm:consultar
```

## Comparação entre as abordagens

| Critério | Driver direto | ORM |
|---|---|---|
| Biblioteca | mysql2 | Prisma |
| Consultas | SQL escrito manualmente | Métodos e modelos do ORM |
| Relacionamentos | JOIN escrito manualmente | Relacionamentos definidos no schema |
| Inserção | Comandos INSERT parametrizados | Métodos como `create()` |
| Consulta | SQL com INNER JOIN | `findMany()` com `include` |
| Log SQL | Não configurado neste exemplo | Habilitado no Prisma Client |

## Conclusão

A utilização do driver direto permite maior controle sobre as instruções SQL executadas, exigindo que o desenvolvedor escreva manualmente as consultas e os relacionamentos.

O ORM facilita a manipulação dos dados por meio de modelos e métodos, além de permitir o carregamento antecipado de relacionamentos.

As duas abordagens funcionaram corretamente no experimento. O driver direto demonstrou como executar SQL parametrizado, enquanto o Prisma apresentou uma forma mais abstrata de trabalhar com os dados e os relacionamentos do banco.