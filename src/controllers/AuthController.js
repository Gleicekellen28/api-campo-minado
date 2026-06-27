const authService = require("../services/AuthService");

class AuthController {

    async register(req, res) {

        try {

            const usuario = await authService.register(req.body);

            return res.status(201).json(usuario);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

    async login(req, res) {

        try {

            const usuario = await authService.login(req.body);

            return res.status(200).json(usuario);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

    async resetPassword(req, res) {

        try {

            const resultado = await authService.resetPassword(req.body);

            return res.status(200).json(resultado);

        } catch (error) {

            return res.status(400).json({
                erro: error.message
            });

        }

    }

}

module.exports = new AuthController();