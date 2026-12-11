
"use strict";

// Calcula a média do aluno
function calcularMedia(notaTrabalho, notaProva) {

    var media = (notaTrabalho + notaProva) / 2;

    return media;

}

// Verifica se o aluno está com média baixa
function verificarMediaBaixa(media) {

    return media < 7;

}
