
"use strict";

var btnConsultar = document.getElementById("btnConsultarAluno");

btnConsultar.addEventListener("click", function() {

    var tbody = document.querySelector("#tabela-alunos tbody");

    tbody.innerHTML = "";

    var alunos = obterAlunos();

    alunos.forEach(function(aluno) {

        var linha = criaLinhaAluno(aluno);

        tbody.appendChild(linha);

    });

});
