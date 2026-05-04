const prompt = require("prompt-sync")();

class Pessoa {
constructor(nome, idade, altura, sexo) {
this.nome = nome;
this.idade = idade;
this.altura = altura;
this.sexo = sexo;
}
}

const pessoal = new Pessoa("João", 16, 1.70, "Masculino")

console.log(pessoal.nome);
console.log(pessoal.idade);
console.log(pessoal.altura);
console.log(pessoal.sexo);

let nome = prompt("Digite o nome: ")
let idade = parseInt(prompt("Digite a idade: "))
let altura = prompt("Digite a altura: ")
let sexo = prompt("Digite o sexo: ")

const pessoa1 = new Pessoa(nome, idade, altura, sexo)

console.log(pessoa1)