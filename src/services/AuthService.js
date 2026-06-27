const userRepository = require("../repositories/UserRepository");

class AuthService {

    validarSenha(senha){

        const regex =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

        if(!regex.test(senha)){
            throw new Error(
                "A senha deve possuir no mínimo 8 caracteres, uma letra maiúscula, um número e um caractere especial."
            );
        }

    }

    async register(data){

        const existe =
        await userRepository.findByEmail(data.email);

        if(existe){
            throw new Error("E-mail já cadastrado.");
        }

        if(data.senha !== data.confirmacaoSenha){
            throw new Error("As senhas não conferem.");
        }

        this.validarSenha(data.senha);

        const usuario =
        await userRepository.create(data);

        return {
            id:usuario.id,
            nome:usuario.nome,
            email:usuario.email,
            dataNascimento:usuario.data_nascimento,
            saldo:usuario.saldo
        };

    }

    async login(data){

        const usuario =
        await userRepository.findByEmail(data.email);

        if(!usuario){
            throw new Error("Usuário não encontrado.");
        }

        if(usuario.senha !== data.senha){
            throw new Error("Senha incorreta.");
        }

        return{
            id:usuario.id,
            nome:usuario.nome,
            email:usuario.email,
            dataNascimento:usuario.data_nascimento,
            saldo:usuario.saldo
        };

    }

    async resetPassword(data){

        const usuario =
        await userRepository.findById(data.id);

        if(!usuario){
            throw new Error("Usuário não encontrado.");
        }

        if(usuario.senha === data.novaSenha){
            throw new Error(
                "A nova senha não pode ser igual à senha atual."
            );
        }

        this.validarSenha(data.novaSenha);

        await userRepository.updatePassword(
            data.id,
            data.novaSenha
        );

        return{
            mensagem:"Senha alterada com sucesso."
        };

    }

}

module.exports = new AuthService();