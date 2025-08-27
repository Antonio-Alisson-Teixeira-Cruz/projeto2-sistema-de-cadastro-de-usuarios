const prompt = require("prompt-sync")()
const Usuario = require("./class/Usuario")

let novoUsuario = "S"
let usuarios = []
while(novoUsuario == "S") {
    let nome = prompt("Digite o nome do usuário: ")
    let idade = prompt("Digite a idade do usuário: ")
    let email = prompt("Digite o email do usuário: ")
    let ativo = prompt("Usuario ativo? [S/N]: ")
    if(ativo !== "S" && ativo !== "N") {
        console.log("Dado incorreto!")
    }

    novoUsuario = prompt("Deseja adicionar outro usuário? [S/N]: ")
    if(novoUsuario !== "S" && novoUsuario !== "N") {
        console.log("Dado incorreto!")
    }

    let usuario = new Usuario(nome, idade, email)
    if(ativo == "S"){
        usuario.ativo = true
    } else if (ativo == "N") {
        usuario.ativo = false
    }
    usuarios.push(usuario)
}

for(let i = 0; i < usuarios.length; i++){
    console.log(`${usuarios[i].boasVindas}`)
    usuarios[i].mostrarDados()

    if(usuarios[i+1] !== undefined){
        console.log("==========================")
    }
}
Usuario.contarUsuarios()