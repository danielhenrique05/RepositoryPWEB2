// Funções Curried (Implemente aqui)
const multiplicaPor = (fator) => {
  return (numero) => {
    return numero * fator
  }
}
const somaCom = (valor) => {
  return (numero) =>{
    return numero + valor
  }
}

// Pipeline:
const pipe = (...fns) => (x) => 
    fns.reduce((valorAtual, fn) => fn(valorAtual), x);

const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

// Teste:
console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75