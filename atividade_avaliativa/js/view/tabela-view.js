"use strict";

var listaAlunos = document.getElementById("listaAlunos");

// Adiciona um aluno na tabela
function adicionarAlunoNaTabela(nome, notaTrabalho, notaProva, media) {

    var linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${nome}</td>
        <td>${notaTrabalho.toFixed(1)}</td>
        <td>${notaProva.toFixed(1)}</td>
        <td>${media.toFixed(1)}</td>
        <td>
            <button type="button" class="botao-excluir">
                Excluir
            </button>
        </td>
    `;

    listaAlunos.appendChild(linha);

    verificarMediasNaTabela();
}

// Verifica quais alunos estão com média baixa
function verificarMediasNaTabela() {

    var linhas = listaAlunos.querySelectorAll("tr");

    linhas.forEach(function(linha) {

        var media = Number(linha.children[3].textContent);

        if (verificarMediaBaixa(media)) {
            linha.classList.add("media-baixa");
        } else {
            linha.classList.remove("media-baixa");
        }

    });
}

// Exclui um aluno da tabela
function excluirAlunoDaTabela(linha) {
    linha.remove();
}