// Função tradicional
const calculaImpostoTradicional = (taxa, valor) => valor * (1 + taxa);

// Sua implementação Curried aqui:
const calculaImposto = (taxa) => {
  return (valor) => {
    return valor * (1 + taxa);
  }
}

// Teste:
const impostoICMS = calculaImposto(0.18); // Fixa a taxa de 18%
const impostoIPI = calculaImposto(0.05);  // Fixa a taxa de 5%

console.log(`Valor com ICMS: ${impostoICMS(100)}`); // Esperado: 118
console.log(`Valor com IPI: ${impostoIPI(100)}`);   // Esperado: 105


/*
  A vantagem de de utilizar o currying em uma aplicação real é a sua reutilização,
   e especialização de funçoes sem repetição de parametros. Em vez de ter que lembrar
   de passar a taxa toda vez que for preciso calcular o preço no sistema, oque tambem 
   aumenta chance de risco de erros e polui o codigo. Usando o currying a gente cria
   funçoes especialistas que já carregam na memoria essas informaçoes da taxa. Isso 
   deixa o codigo mais limpo, legivel e facilita o uso direito eem metodos

*/