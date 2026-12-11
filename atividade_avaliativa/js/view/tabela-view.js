
"use strict";

var listaAlunos = document.getElementById("listaAlunos");

// Cria uma linha para o aluno
function criaLinhaAluno(aluno) {

    var linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${aluno.nome}</td>
        <td>${aluno.trabalho.toFixed(1)}</td>
        <td>${aluno.prova.toFixed(1)}</td>
        <td>${aluno.media.toFixed(1)}</td>
        <td>
            <button type="button" class="botao-excluir">
                Excluir
            </button>
        </td>
    `;

    if (verificarMediaBaixa(aluno.media)) {
        linha.classList.add("media-baixa");
    }

    return linha;
}

// Adiciona um aluno na tabela
function adicionarAlunoNaTabela(nome, notaTrabalho, notaProva, media) {

    var aluno = {
        nome: nome,
        trabalho: notaTrabalho,
        prova: notaProva,
        media: media
    };

    listaAlunos.appendChild(criaLinhaAluno(aluno));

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
