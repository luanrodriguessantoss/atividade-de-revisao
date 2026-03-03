let produtos = ["Arroz", "Feijão", "Azeite", "Abacaxi", "Macarrão"];

console.log("list", produtos);

let results = produtos.filter(p => p.startsWith("A"))
console.log("filtered:", results)