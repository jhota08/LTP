let pessoa = {
nome: "Maria",
idade: 30,
profissao: "Engenheira",
saudacao: function() {
console.log(`Olá,meu nome é ${this.nome} e tenho ${this.idade} anos`)
}
}


pessoa.saudacao();
console.log(pessoa instanceof Object);
console.log(pessoa instanceof Array);