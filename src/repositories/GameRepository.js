const db = require("../config/db");

class GameRepository {

    async create(game) {

        const result = await db.query(
            `INSERT INTO games
            (
                user_id,
                valor_aposta,
                premio_atual,
                status,
                tabuleiro,
                diamantes_encontrados,
                posicoes_reveladas
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7)
            RETURNING *`,
            [
                game.idUser,
                game.valor_aposta,
                game.premio_atual,
                game.status,
                JSON.stringify(game.tabuleiro),
                game.diamantes_encontrados,
                JSON.stringify([])
            ]
        );

        return result.rows[0].id;

    }

    async findById(id) {

        const result = await db.query(
            "SELECT * FROM games WHERE id=$1",
            [id]
        );

        return result.rows[0];

    }

    async findGameInProgress(userId) {

        const result = await db.query(
            "SELECT * FROM games WHERE user_id=$1 AND status='EM_ANDAMENTO'",
            [userId]
        );

        return result.rows[0];

    }

    async update(game) {

        const result = await db.query(
            `UPDATE games
             SET
                premio_atual=$1,
                status=$2,
                diamantes_encontrados=$3,
                posicoes_reveladas=$4
             WHERE id=$5
             RETURNING *`,
            [
                game.premio_atual,
                game.status,
                game.diamantes_encontrados,
                JSON.stringify(game.posicoes_reveladas),
                game.id
            ]
        );

        return result.rows[0];

    }

}

module.exports = new GameRepository();