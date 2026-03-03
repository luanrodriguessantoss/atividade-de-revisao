function validarSenha(senha) {
    if (senha.length > 8) {
        return "Senha válida";
    } else {
        return "Senha muito curta";
    }
}

const input = document.getElementById("inputSenha");
const botao = document.getElementById("btnValidar");
const areaResultado = document.getElementById("resultado");

botao.onclick = function() {
    const textoDigitado = input.value;
    const mensagem = validarSenha(textoDigitado);
    
    areaResultado.innerText = mensagem;
    
    if (mensagem === "Senha válida") {
        areaResultado.style.color = "rgb(0, 247, 58)"; 
    } else {
        areaResultado.style.color = "rgb(185, 5, 23)";
    }
}