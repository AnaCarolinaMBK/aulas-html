"use strict";

// Calcula a média do aluno
function calcularMedia(notaTrabalho, notaProva) {
    return (notaTrabalho + notaProva) / 2;
}

// Verifica se o aluno ficou com média baixa
function verificarMediaBaixa(media) {
    return media < 7;
}