const GameService = require("../services/GameService");

class GameController {

    async start(req, res) {

        try {

            const { idUser, valorAposta } = req.body;

            const resultado = await GameService.startGame(idUser, valorAposta);

            return res.status(201).json(resultado);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

    async reveal(req, res) {

        try {

            const { gameId } = req.params;
            const { linha, coluna } = req.body;

            const resultado = await GameService.revealPosition(gameId, linha, coluna);

            return res.status(200).json(resultado);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

    async cashout(req, res) {

        try {

            const { gameId } = req.params;

            const resultado = await GameService.cashout(gameId);

            return res.status(200).json(resultado);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

}

module.exports = new GameController();
