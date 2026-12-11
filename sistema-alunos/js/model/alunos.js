
"use strict";

// Lista que armazenará os alunos
var listaAlunos = JSON.parse(localStorage.getItem("alunos")) || [];

// Cadastra um novo aluno
function cadastrarAluno(nome, notaTrabalho, notaProva) {

    var aluno = {
        id: Date.now(),
        nome: nome,
        notaTrabalho: notaTrabalho,
        notaProva: notaProva,
        media: calcularMedia(notaTrabalho, notaProva)
    };

    listaAlunos.push(aluno);

    localStorage.setItem("alunos", JSON.stringify(listaAlunos));

    return aluno;
}

// Retorna todos os alunos
function obterAlunos() {

    return listaAlunos;

}

// Pesquisa alunos pelo nome
function consultarAluno(nome) {

    return listaAlunos.filter(function(aluno) {

        return aluno.nome.toLowerCase().includes(nome.toLowerCase());

    });

}

// Busca um aluno pelo ID
function obterAlunoPorId(id) {

    return listaAlunos.find(function(aluno) {

        return aluno.id === Number(id);

    });

}

// Exclui um aluno
function excluirAluno(id) {

    var indice = listaAlunos.findIndex(function(aluno) {

        return aluno.id === Number(id);

    });

    if (indice !== -1) {
        listaAlunos.splice(indice, 1);

        localStorage.setItem("alunos", JSON.stringify(listaAlunos));
        return true;
    }

    return false;

}
