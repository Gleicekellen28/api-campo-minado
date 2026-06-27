-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    data_nascimento DATE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    saldo NUMERIC(10,2) DEFAULT 0
);

-- Tabela de jogos
-- ON DELETE CASCADE garante que ao deletar um usuário,
-- todos os jogos vinculados a ele são removidos automaticamente
CREATE TABLE IF NOT EXISTS games (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    valor_aposta NUMERIC(10,2) NOT NULL,
    premio_atual NUMERIC(10,2) DEFAULT 0,
    status VARCHAR(20) NOT NULL,
    tabuleiro JSONB NOT NULL,
    diamantes_encontrados INTEGER DEFAULT 0,
    posicoes_reveladas JSONB DEFAULT '[]'
);
