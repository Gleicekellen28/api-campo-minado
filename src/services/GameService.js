const GameRepository = require("../repositories/GameRepository");
const UserRepository = require("../repositories/UserRepository");

class GameService {

    async startGame(idUser, valorAposta) {

        const usuario = await UserRepository.findById(idUser);

        if (!usuario) {
            throw new Error("Usuário não encontrado.");
        }

        if (Number(usuario.saldo) < Number(valorAposta)) {
            throw new Error("Saldo insuficiente.");
        }

        const jogoEmAndamento = await GameRepository.findGameInProgress(idUser);

        if (jogoEmAndamento) {
            throw new Error("Você já possui uma partida em andamento.");
        }

        // Criar tabuleiro 5x5 com diamantes
        const tabuleiro = [];

        for (let linha = 0; linha < 5; linha++) {

            tabuleiro[linha] = [];

            for (let coluna = 0; coluna < 5; coluna++) {

                tabuleiro[linha][coluna] = {
                    tipo: "DIAMANTE",
                    revelado: false
                };

            }

        }

        // Posicionar 5 bombas aleatoriamente
        let bombas = 5;

        while (bombas > 0) {

            const linha = Math.floor(Math.random() * 5);
            const coluna = Math.floor(Math.random() * 5);

            if (tabuleiro[linha][coluna].tipo === "DIAMANTE") {

                tabuleiro[linha][coluna].tipo = "BOMBA";
                bombas--;

            }

        }

        // Debitar aposta do saldo
        const novoSaldo = Number(usuario.saldo) - Number(valorAposta);
        await UserRepository.updateSaldo(idUser, novoSaldo);

        // Criar o jogo no banco
        const gameId = await GameRepository.create({
            idUser: idUser,
            valor_aposta: valorAposta,
            premio_atual: 0,
            status: "EM_ANDAMENTO",
            tabuleiro: tabuleiro,
            diamantes_encontrados: 0
        });

        return { gameId };

    }

    async revealPosition(gameId, linha, coluna) {

        const jogo = await GameRepository.findById(gameId);

        if (!jogo) {
            throw new Error("Jogo não encontrado.");
        }

        if (jogo.status !== "EM_ANDAMENTO") {
            throw new Error("Este jogo já foi encerrado.");
        }

        // Verificar se a posição já foi revelada
        const posicoesReveladas = jogo.posicoes_reveladas || [];

        const jaRevelada = posicoesReveladas.some(
            p => p.linha === linha && p.coluna === coluna
        );

        if (jaRevelada) {
            throw new Error("Posição já revelada. Escolha outra posição.");
        }

        const tabuleiro = jogo.tabuleiro;
        const celula = tabuleiro[linha][coluna];

        // Registrar posição revelada
        posicoesReveladas.push({ linha, coluna });

        // Se for bomba: encerra o jogo sem prêmio
        if (celula.tipo === "BOMBA") {

            await GameRepository.update({
                id: jogo.id,
                premio_atual: 0,
                status: "PERDIDO",
                diamantes_encontrados: jogo.diamantes_encontrados,
                posicoes_reveladas: posicoesReveladas
            });

            return {
                resultado: "BOMBA",
                status: "PERDIDO"
            };

        }

        // Se for diamante: calcular prêmio acumulado
        const diamantes = Number(jogo.diamantes_encontrados) + 1;
        const premio = Number(jogo.valor_aposta) * (1 + diamantes * 0.33);

        await GameRepository.update({
            id: jogo.id,
            premio_atual: premio,
            status: "EM_ANDAMENTO",
            diamantes_encontrados: diamantes,
            posicoes_reveladas: posicoesReveladas
        });

        return {
            resultado: "DIAMANTE",
            diamantesEncontrados: diamantes,
            premioAtual: Math.round(premio)
        };

    }

    async cashout(gameId) {

        const jogo = await GameRepository.findById(gameId);

        if (!jogo) {
            throw new Error("Jogo não encontrado.");
        }

        if (jogo.status !== "EM_ANDAMENTO") {
            throw new Error("Este jogo já foi encerrado.");
        }

        if (Number(jogo.diamantes_encontrados) === 0) {
            throw new Error("Você precisa revelar pelo menos um diamante antes de sacar.");
        }

        const premio = Number(jogo.premio_atual);

        // Finalizar jogo como GANHO
        await GameRepository.update({
            id: jogo.id,
            premio_atual: premio,
            status: "GANHO",
            diamantes_encontrados: jogo.diamantes_encontrados,
            posicoes_reveladas: jogo.posicoes_reveladas
        });

        // Creditar prêmio ao usuário
        const usuario = await UserRepository.findById(jogo.user_id);
        const novoSaldo = Number(usuario.saldo) + premio;
        await UserRepository.updateSaldo(jogo.user_id, novoSaldo);

        return {
            mensagem: "Saque realizado com sucesso!",
            premioFinal: Math.round(premio)
        };

    }

}

module.exports = new GameService();
