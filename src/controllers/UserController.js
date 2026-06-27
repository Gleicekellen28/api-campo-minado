const userService = require("../services/UserService");

class UserController{

    async getById(req,res){

        try{

            const usuario =
            await userService.getById(req.params.id);

            res.json(usuario);

        }catch(error){

            res.status(400).json({
                erro:error.message
            });

        }

    }

    async dashboard(req,res){

        try{

            const dados =
            await userService.dashboard(req.query.id);

            res.json(dados);

        }catch(error){

            res.status(400).json({
                erro:error.message
            });

        }

    }

    async updateSaldo(req,res){

        try{

            const usuario =
            await userService.updateSaldo(
                req.params.id,
                req.body.saldo
            );

            res.json(usuario);

        }catch(error){

            res.status(400).json({
                erro:error.message
            });

        }

    }

    async delete(req,res){

        try{

            const resultado =
            await userService.delete(req.params.id);

            res.json(resultado);

        }catch(error){

            res.status(400).json({
                erro:error.message
            });

        }

    }

}

module.exports = new UserController();