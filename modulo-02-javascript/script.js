let nome = "Alex";
let idade = 40;
idade = 44;
const cidade = "São Paulo";
let profissao = "Desenvolvedor de Sistemas Web"


// console.log(nome);
// console.log(idade);
// console.log(cidade);

console.log("Nome: "+ nome + " tenho " + idade + " anos de idade e sou " + profissao)

console.log(idade + 10);
console.log("40" + 10);
console.log(idade * 2);
console.log(idade / 2);
console.log(idade % 5);

console.log(`Nome: ${nome}, tenho ${idade} anos e sou ${profissao}`);

let preco = 25;
let quantidade = 4;
let total = preco * quantidade;
console.log(`Total: R$ ${total}`);

let nota = 8;

if (nota >= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}


if (nota >= 9) {
  console.log("Excelente");
} else if (nota >= 7) {
  console.log("Aprovado");
} else if (nota >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
 if (idade >= 18){
  console.log("Maior de idade");
 }else{
  console.log("Menor de idade");
 }