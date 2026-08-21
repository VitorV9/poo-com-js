class Personagem {
    constructor(nome, tipo) {
        if (this.constructor === Personagem) {
            throw new Error("Classe abstrata 'Personagem' não pode ser instanciada diretamente.");
        }
        this.nome = nome;
        this.tipo = tipo;
    }

    apresentar() {
        console.log(`Olá, eu sou ${this.nome}, da classe ${this.tipo}.`);
    }

}

class Guerreiro extends Personagem {
    constructor(nome) {
        super(nome, "Guerreiro");
    }

    usarHabilidade() {
        console.log(`${this.nome} usou um Ataque de Espada Pesada!`);
    }
}

class Mago extends Personagem {
    constructor(nome) {
        super(nome, "Mago");
    }

    usarHabilidade() {
        console.log(`${this.nome} lançou uma Bola de Fogo!`);
    }
}

const personagem1 = new Guerreiro("Arthur");
const personagem2 = new Mago("Merlin");
const personagem3 = new Guerreiro("Lancelot");

console.log("")

personagem1.apresentar();
personagem1.usarHabilidade();

console.log("")

personagem2.apresentar();
personagem2.usarHabilidade();

console.log("")

personagem3.apresentar();
personagem3.usarHabilidade();

console.log("")