## QUESTAO 1
  a aplicação parcial ée o processo de fixar um numero de argumentos de uma função, produzindo uma outra função com menos argumentos já o currying é a tecnica de transformar uma função que recebe multiplos argumentos em uma sequencia de funçoes, cada uma recebendo um unico argumento 

## QUESTAO 2
  a principal caracteristica do currying  é a maneira que ele divide as funçoes em sequencia. EX uma função que recebe vario parametros é quebrada em uma sequencia e cada função dessa sequencia recebendo um argumento 

  NAO CURRIED:

    const sum(a, b ,c) => a + b + c; 
    const curriedSUM = (a) => (b) => (c) => a + b + c;

    const soma1 = curriedSUM(1)
    const soma1e2 = soma1(2)

    log(soma1e2(3))


## QUESTAO 3

  A composição de funçoes é ato de unir funçoes com o objetivo que a saida de uma seja a entrada da proxima. Como a composição preecisa de funçoes quee recebam apenas um dado por vez, o Currying permite quberar funçoes de varios parametros e pre fixar configuraçoes, deixando apenas o ultimo parametro livre para receber o fluxo de dados da composição

## QUESTAO 4

  O padrão compose é uma função utilitaria que executa as funçoes da direita para esquerda ja o pipe faz o contrario disso uma função que percorre da esquerda para a direita

  para implementalo usamos o operador rest(...funcoes) para aceitar qualquer quantidade de funçoes e os metodos de array reduce ou reduceRight para executalos em sequencia.

  usa o reduce para passar o valor inicial da primeira função até a ultima

  const pipe = (...funcoes) => (valorInit) =>
    funcoes.reduce((acumulador, fn) => fn(acumulador), valorInit);

  usa o reduceRight para fazer o mesmo processo so que começando pela ultima função passada como argumento

  const pipe = (...funcoes) => (valorInit) =>
    funcoes.reduceRight((acumulador, fn) => fn(acumulador), valorInit);
