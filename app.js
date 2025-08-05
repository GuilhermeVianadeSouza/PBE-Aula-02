/*************************************************************************************************************
 * Objetivo: Realizar o calculo de média escolares. Trabalhando com entrada de dados, variáveis e condicionais
 * Autor: Guilherme Viana de Souza
 * Data: 01/08/2025
 * Versão: 1.0
 ***************************************************************************************************************/

/** Formas de criar variáveis:
 * LET -> Permite criar um espaço em memória (variável), deve-se obrigatóriamente utilizer apenas dentro de
 *        um bloco (IF, LOOP, Funcition, etc). Essa variável nasce e morre dentro deste bloco
 * VAR -> Permite criar um espaço em memória (variável), porém é um método mais antigo de JS, quase não se utiliza
 *        mais em projeto
 * CONST -> Permite criar um espaço em memória (variável), cujo conteúdo não sofre mudança durante o programa.
 *          podemos criar uma const em qualquer parte do código. OBS: Recomenda-se que a escrita de uma CONST seja em
 *          MAIUSCULO
 * 
 * 
 * Formas de conversão de dados
 * String() -> Permite converter um objeto ou variável em string
 * Number() -> Permite converter um objeto ou variável em numero (Inteiro ou float)
 * ParseInt() -> -> Permite converter um objeto ou variável em numero Inteiro 
 * ParseFloat() -> Permite converter um objeto ou variável em numero decimal
 * Boolean() -> Permite converter um objeto em valor booleano (True/False)
 * Object() -> Permite converter uma variável em objeto (ARRAY, JSON, Classe)
 * 
 * 
 * 
 * 
 * 
 *toUpperCase() -> converte uma string para MAIUSCULO 
 *toLowerCase() -> converte uma string para minusculo 
 *
 * tofixed() -> Permite limitar a quantidade de casas decimais
 * 
 * Operadores de comparação
 * 
 * ==   -> Validação de igualdade entre conteúdos
 * >    -> Validação de menor valor
 * <    -> Validação de maior valor
 * >=   -> Validação de maior valor ou igualdade
 * <=   -> Validação de menor valor ou igualdade
 * !=   -> Validação de diferença entre conteúdos
 * ===  -> Validação de igualdade entre conteúdos e igualdade no tipos de dados
 * !==  -> Validação de diferença entre conteúdos e igualdade nos tipos de dados 
 *          (sempre verificar a documentação da linguagem)
 * !=!  -> Validação de diferença entre conteúdos e diferença entre tipos de dados
 *          (sempre verificar a documentação da linguagem)
 * 
 * Operadores Lógicos
 * E    AND     &&
 * OU   OR      ||
 * Não  NOT     ! 
 * 
 * 
 * 
 * 
 * 
 * 
*/

//Padrão de mensagens de erro da aplicação.
const MESSAGE_ERROR_EMPTY        =   'ERRO:Existem campos que não foram preenchidos.'
const MESSAGE_ERROR_NOT_NUMBER   =   'ERRO: Não é possível calcular com a entrada de letras.'
const MESSAGE_ERROR_OUT_OF_RANGE =   'ERRO: Os valores informados precisam ser entre 0 até 10.'

//Import da biblioteca que calcula a média
var mediaEscolar = require('./modulo/media.js')

//import da biblioteca do readline
var readline = require('readline')

//Criando um objeto para entrada e saida de dados via terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Entrada de dados do nome do aluno
entradaDeDados.question('Digite o nome do aluno:', function(nome){
    //Recebe o call back e converte para MAIUSCULO
    let nomeAluno = String(nome).toUpperCase()

    //entradas de dados da nota1
    entradaDeDados.question('Digite a nota1:', function(valor1){
        let nota1 = valor1

        //entradas de dados da nota2
        entradaDeDados.question('Digite a nota2:', function(valor2){
            let nota2 = valor2

            //entradas de dados da nota3
            entradaDeDados.question('digite a nota3:', function(valor3){
                let nota3 = valor3

                //entrada de dados da nota4
                entradaDeDados.question('digite a nota4:', function(valor4){
                    let nota4 = valor4

                    //validação de tratamento de entrada vazia
                    if(nota1 == '' || nota2 == '' || nota3 == '' || nota4 == '' || nomeAluno == ''){
                        console.log(MESSAGE_ERROR_EMPTY)

                    //Validação de tratamento em caso de que não venha entrada com números
                    } else if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)){
                        console.log(MESSAGE_ERROR_NOT_NUMBER)

                    //Validação de tratamento em caso de numeros menores que 0 ou maiores que 10
                    }else if(Number(nota1) < 0 || Number(nota1) > 10 || Number(nota2) < 0 || Number(nota2) > 10 || Number(nota3) < 0 || Number(nota3) > 10 || Number(nota4) < 0 || Number(nota4) > 10){
                        console.log(MESSAGE_ERROR_OUT_OF_RANGE)

                    }else{
                    //Chama a função para gerar a media
                       let media = mediaEscolar.calcularMedia (nota1, nota2, nota3, nota4)
                       //chama a função para validar o status do aluno
                       let statusAluno = mediaEscolar.validarStatus(media)
                        
                       if(statusAluno){
                        console.log(`O aluno(a) ${nomeAluno} teve a média: ${media} e está: ${statusAluno}`)
                        entradaDeDados.close()
                       }
                         
                    } 

                })//Fechamento da nota 4
            })//Fechamento da nota 3
        })//Fechamendo da nota2
    })//Fechamento da nota1
})//Fechamento do nome