# API Campo Minado

API REST desenvolvida em Node.js para uma plataforma de apostas baseada no jogo Campo Minado.

## Tecnologias Utilizadas

- Node.js
- Express.js
- PostgreSQL
- dotenv
- cors
- nodemon

## Integrantes

- (coloque os nomes do grupo aqui)

## Instalação

Clone o repositório:

```bash
git clone https://github.com/usuario/api-campo-minado.git
```

Acesse a pasta do projeto:

```bash
cd api-campo-minado
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=campo_minado
DB_USER=postgres
DB_PASSWORD=postgres

PORT=3000
```

## Banco de Dados

Crie o banco e execute o script SQL para criar as tabelas:

```bash
psql -U postgres -c "CREATE DATABASE campo_minado;"
psql -U postgres -d campo_minado -f src/config/database.sql
```

## Executando a aplicação

```bash
npm run dev
```

A API estará disponível em: `http://localhost:3000`

## Endpoints

### Autenticação

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /auth/register | Cadastrar novo usuário |
| POST | /auth/login | Autenticar usuário |
| PATCH | /auth/reset-password | Redefinir senha |

### Usuários

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /users/dashboard | Estatísticas do usuário |
| GET | /users/:id | Buscar usuário por ID |
| PUT | /users/:id | Atualizar saldo |
| DELETE | /users/:id | Excluir usuário |

### Jogos

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /games/start | Iniciar nova partida |
| POST | /games/:gameId/reveal | Revelar posição do tabuleiro |
| POST | /games/:gameId/cashout | Sacar prêmio acumulado |

## Exemplos de uso

### Cadastro de usuário
```json
POST /auth/register
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "dataNascimento": "1990-01-01",
  "senha": "Senha@123",
  "confirmacaoSenha": "Senha@123"
}
```

### Iniciar jogo
```json
POST /games/start
{
  "idUser": 1,
  "valorAposta": 100
}
```

### Revelar posição
```json
POST /games/1/reveal
{
  "linha": 2,
  "coluna": 3
}
```
