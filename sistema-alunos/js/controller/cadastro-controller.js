
"use strict";

// Captura o formulário
var formulario = document.getElementById("formulario");

// Captura os campos
var campoNome = document.getElementById("nome");
var campoTrabalho = document.getElementById("notaTrabalho");
var campoProva = document.getElementById("notaProva");

// Evento de cadastro
formulario.addEventListener("submit", function(event) {

    // Impede a página de atualizar
    event.preventDefault();

    // Pega os valores digitados
    var nome = campoNome.value.trim();
    var notaTrabalho = Number(campoTrabalho.value);
    var notaProva = Number(campoProva.value);

    // Verifica se as notas estão entre 0 e 10
    if (
        notaTrabalho < 0 || notaTrabalho > 10 ||
        notaProva < 0 || notaProva > 10
    ) {
        mostrarMensagem("As notas devem estar entre 0 e 10.");
        return;
    }

    // Cadastra o aluno no Model
    cadastrarAluno(nome, notaTrabalho, notaProva);

    // Mostra mensagem
    mostrarMensagem("Aluno cadastrado com sucesso!");

    // Limpa os campos
    formulario.reset();

});
