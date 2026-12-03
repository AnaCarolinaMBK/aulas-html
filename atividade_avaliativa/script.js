const formulario = document.getElementById("formulario");
const listaAlunos = document.getElementById("listaAlunos");

function calcularMedia(notaTrabalho, notaProva) {

    return (notaTrabalho + notaProva) / 2;

}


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
    colunaTrabalho.textContent = notaTrabalho;
    colunaProva.textContent = notaProva;
    colunaMedia.textContent = media.toFixed(1);

    if (media < 5) {
    linha.classList.add("media-baixa");
    }

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";

    botaoExcluir.classList.add("botao-excluir");

    botaoExcluir.addEventListener("click", function() {

        linha.remove();

    });

    colunaAcoes.appendChild(botaoExcluir);

    linha.appendChild(colunaNome);
    linha.appendChild(colunaTrabalho);
    linha.appendChild(colunaProva);
    linha.appendChild(colunaMedia);
    linha.appendChild(colunaAcoes);

    listaAlunos.appendChild(linha);


    formulario.reset();
    
});
