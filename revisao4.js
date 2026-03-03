let usuario = {
    nome: "Lucas Oliveira",
    idade: 20,
    email: "lucas@provedor.com",
    ativo: true
};

console.log(usuario.nome);
console.log(usuario.email);

if (usuario.idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}