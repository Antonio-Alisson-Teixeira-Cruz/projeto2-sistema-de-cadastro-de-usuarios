class Usuario {
    #ativo
    static totalUsuarios = 0
    constructor(nome, idade, email) {
        this.nome = nome
        this.idade = idade
        this.email = email
        Usuario.totalUsuarios++
    }
    get ativo() {
        return this.#ativo
    }

    set ativo(valor) {
        if (valor === true || valor === false){
            this.#ativo = valor
        }
    }

    get boasVindas() {
        return `Bem-vindo, ${this.nome}!`
    }

    mostrarDados(){
        console.log(`Nome: ${this.nome}
Idade: ${this.idade}
Email:${this.email}
Ativo: ${this.#ativo}`)
    }

    static contarUsuarios (){
        console.log(`Total de usuários criados: ${this.totalUsuarios}`)
    }
}

module.exports = Usuario