const userRepository = require("../repositories/UserRepository");

class UserService {

    async getById(id){

        const usuario = await userRepository.findById(id);

        if(!usuario){
            throw new Error("Usuário não encontrado.");
        }

        return{
            id:usuario.id,
            nome:usuario.nome,
            email:usuario.email,
            saldo:usuario.saldo
        };

    }

    async dashboard(id){

        return await userRepository.dashboard(id);

    }

    async updateSaldo(id,saldo){

        if(saldo < 0){
            throw new Error("Saldo não pode ser negativo.");
        }

        saldo = Number(saldo).toFixed(2);

        return await userRepository.updateSaldo(id,saldo);

    }

    async delete(id){

        await userRepository.delete(id);

        return{
            mensagem:"Usuário removido com sucesso."
        };

    }

}

module.exports = new UserService();