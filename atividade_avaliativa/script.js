const formulario = document.getElementById("formulario");
const listaAlunos = document.getElementById("listaAlunos");

function calcularMedia(notaTrabalho, notaProva) {
    return (notaTrabalho + notaProva) / 2;
}

function verificarMedias() {

    const linhas = listaAlunos.querySelectorAll("tr");

    linhas.forEach(function(linha) {

        const notaTrabalho = Number(linha.children[1].textContent);
        const notaProva = Number(linha.children[2].textContent);

        const media = calcularMedia(notaTrabalho, notaProva);

        if (media < 7.0) {
            linha.classList.add("media-baixa");
        }

    });

}

verificarMedias();

listaAlunos.addEventListener("click", function(event) {

    if (event.target.classList.contains("botao-excluir")) {

        event.target.closest("tr").remove();

    }

});


formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const notaTrabalho = Number(document.getElementById("notaTrabalho").value);
    const notaProva = Number(document.getElementById("notaProva").value);

    const media = calcularMedia(notaTrabalho, notaProva);

    const linha = document.createElement("tr");

    const colunaNome = document.createElement("td");
    const colunaTrabalho = document.createElement("td");
    const colunaProva = document.createElement("td");
    const colunaMedia = document.createElement("td");
    const colunaAcoes = document.createElement("td");

    colunaNome.textContent = nome;
    colunaTrabalho.textContent = notaTrabalho.toFixed(1);
    colunaProva.textContent = notaProva.toFixed(1);
    colunaMedia.textContent = media.toFixed(1);

    if (media < 7.0) {
        linha.classList.add("media-baixa");
    }

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.type = "button";
    botaoExcluir.classList.add("botao-excluir");

    colunaAcoes.appendChild(botaoExcluir);

    linha.appendChild(colunaNome);
    linha.appendChild(colunaTrabalho);
    linha.appendChild(colunaProva);
    linha.appendChild(colunaMedia);
    linha.appendChild(colunaAcoes);

    listaAlunos.appendChild(linha);

    formulario.reset();

});
