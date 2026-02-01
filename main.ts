//função de multiplicação que deverá receber como argumentos dois números e retornar a multiplicação deles; 

let numero1: number = 21; 
let numero2: number = 60;

function multiplicar(numero1: number, numero2: number): number {
    return numero1 * numero2;
}

console.log(multiplicar(numero1, numero2));

//função de saudação que deverá receber um nome e retornar a concatenação “Olá “ + nome;

const nome: string = 'Karol';

function saudacao(nome: string): string {
    return 'Olá ' + nome;
}

console.log(saudacao(nome));
