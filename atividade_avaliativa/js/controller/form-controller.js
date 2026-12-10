"use strict";

var formulario = document.getElementById("formulario");

var nome = document.getElementById("nome");
var notaTrabalho = document.getElementById("notaTrabalho");
var notaProva = document.getElementById("notaProva");

// Cadastrar aluno
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    var nomeAluno = nome.value.trim();

    var trabalho = Number(notaTrabalho.value);
    var prova = Number(notaProva.value);

    // Calcula a média usando o Model
    var media = calcularMedia(trabalho, prova);

    // Envia os dados para a View
    adicionarAlunoNaTabela(nomeAluno, trabalho, prova, media);

    formulario.reset();

});

// Excluir aluno
listaAlunos.addEventListener("click", function(event) {

    if (event.target.classList.contains("botao-excluir")) {

        var linha = event.target.closest("tr");

        excluirAlunoDaTabela(linha);

    }

});

// Verifica também os alunos que já estão cadastrados no HTML
verificarMediasNaTabela();