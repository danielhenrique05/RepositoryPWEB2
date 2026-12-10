const pipe = (...fns) => (x) => 
    fns.reduce((valorAtual, fn) => fn(valorAtual), x);

// Funções auxiliares (puras)
const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

// Pipeline:
const processaString = pipe(
    toUpperCase,
    removeSpaces,
    addExclamation
);

console.log(processaString("programacao funcional")); // Esperado: "PROGRAMACAOFUNCIONAL!"