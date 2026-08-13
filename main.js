const chalk = require("chalk")
const read = require("readline-sync")

let nome = read.question("Digite seu nome: ")

console.log(chalk.blue("Olá, ", nome))

