
"use strict";

// Mostra os alunos na tabela
function mostrarAlunos(alunos) {

    var lista = document.getElementById("listaAlunos");

    // Limpa a tabela antes de preencher
    lista.innerHTML = "";

    alunos.forEach(function(aluno) {

        // Cria uma linha
        var linha = document.createElement("tr");

        // Verifica a situação do aluno
        var situacao = aluno.media >= 7 ? "Aprovado" : "Recuperação";

        // Destaca quem está com média baixa
        if (aluno.media < 7) {
            linha.classList.add("media-baixa");
        }

        // Preenche a linha
        linha.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.notaTrabalho.toFixed(1)}</td>
            <td>${aluno.notaProva.toFixed(1)}</td>
            <td>${aluno.media.toFixed(1)}</td>
            <td>${situacao}</td>
        `;

        // Adiciona a linha na tabela
        lista.appendChild(linha);

    });

}
