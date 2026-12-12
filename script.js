// Cria uma função que corre sempre que o utilizador escreve uma nota e prime Enter
function avaliarNota() {

    // Vai buscar os elementos HTML pelos seus identificadores (id)
    let campo = document.getElementById("campoNota");
    let resultado = document.getElementById("resultado");

    // Guarda o valor escrito pelo utilizador numa variável chamada nota
    let nota = Number(campo.value);

    // Repõe a cor normal do texto antes de avaliar a nova nota
    resultado.style.color = "#1e293b";

    // Verifica primeiro se a nota é inválida (menor que 0 ou maior que 20, ou vazio)
    if (campo.value === "" || nota < 0 || nota > 20) {

        // Mostra uma mensagem de erro caso o valor esteja fora do intervalo permitido
        resultado.textContent = "Nota inválida! Por favor, insere um valor entre 0 e 20.";
        // Muda a cor do texto para vermelho
        resultado.style.color = "red";

    // Caso contrário, verifica se a nota é inferior a 10 (negativa)
    } else if (nota < 10) {

        // Muda o texto para indicar que o aluno reprovou
        resultado.textContent = "Nota: " + nota + " valores - Reprovado";
        // Muda a cor do texto para vermelho por ser nota negativa
        resultado.style.color = "red";

    // Caso contrário, verifica se a nota é inferior a 14 (entre 10 e 13.9)
    } else if (nota < 14) {

        // Muda o texto para indicar a menção Suficiente
        resultado.textContent = "Nota: " + nota + " valores - Suficiente";

    // Caso contrário, verifica se a nota é inferior a 18 (entre 14 e 17.9)
    } else if (nota < 18) {

        // Muda o texto para indicar a menção Bom
        resultado.textContent = "Nota: " + nota + " valores - Bom";

    // Caso contrário, a nota só pode estar entre 18 e 20
    } else {

        // Muda o texto para indicar a menção Muito Bom
        resultado.textContent = "Nota: " + nota + " valores - Muito Bom";

    // Fecha o bloco de decisões condicionais
    }

    // Limpa o número escrito dentro da caixa de texto
    campo.value = "";
}