const db = require("../config/db");

class UserRepository {

    async create(user) {

        const sql = `
            INSERT INTO users
            (nome, email, data_nascimento, senha, saldo)
            VALUES($1, $2, $3, $4, $5)
            RETURNING *;
        `;

        const values = [
            user.nome,
            user.email,
            user.dataNascimento,
            user.senha,
            0
        ];

        const result = await db.query(sql, values);

        return result.rows[0];
    }

    async findByEmail(email) {

        const result = await db.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );

        return result.rows[0];
    }

    async findById(id) {

        const result = await db.query(
            "SELECT * FROM users WHERE id=$1",
            [id]
        );

        return result.rows[0];
    }

    async updatePassword(id, senha) {

        const result = await db.query(
            "UPDATE users SET senha=$1 WHERE id=$2 RETURNING *",
            [senha, id]
        );

        return result.rows[0];
    }

    async updateSaldo(id, saldo) {

        const result = await db.query(
            "UPDATE users SET saldo=$1 WHERE id=$2 RETURNING *",
            [saldo, id]
        );

        return result.rows[0];
    }

    async delete(id) {

        await db.query(
            "DELETE FROM users WHERE id=$1",
            [id]
        );

    }

    async dashboard(id) {

        const result = await db.query(`
            SELECT
                COUNT(*) AS "totalJogos",
                COUNT(*) FILTER (WHERE status = 'GANHO') AS vitorias,
                COUNT(*) FILTER (WHERE status = 'PERDIDO') AS derrotas,
                COALESCE(SUM(premio_atual) FILTER (WHERE status = 'GANHO'), 0) AS "valorGanho",
                COALESCE(SUM(valor_aposta) FILTER (WHERE status = 'PERDIDO'), 0) AS "valorPerdido"
            FROM games
            WHERE user_id = $1
        `, [id]);

        return result.rows[0];
    }

}

module.exports = new UserRepository();
