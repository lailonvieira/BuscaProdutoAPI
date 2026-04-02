
const inputProduto = document.getElementById("inputProduto");
const botaoBuscar = document.getElementById("buscar");
const lista = document.getElementById("lista");

const produtos = {
    "001": {
        nome: "Notebook",
        preco: 3500,
        categoria: "Eletrônicos"
    },
    "002": {
        nome: "Celular",
        preco: 2000,
        categoria: "Eletrônicos"
    },
    "003": {
        nome: "Tênis",
        preco: 300,
        categoria: "Vestuário"
    }
};

function limparTela() {
    lista.innerHTML = "";
}

function mostrarMensagem(msg) {
    lista.innerHTML = `<p class="erro">${msg}</p>`;
}

function buscarProduto() {
    limparTela();

    const codigo = inputProduto.value.trim();

    if (codigo === "") {
        mostrarMensagem("Digite um código!");
        return;
    }

    const produto = produtos[codigo];

    if (!produto) {
        mostrarMensagem("Produto não encontrado!");
        return;
    }

    lista.innerHTML = `
        <div class="card">
            <h2>${produto.nome}</h2>
            <p><strong>Preço:</strong> R$ ${produto.preco}</p>
            <p><strong>Categoria:</strong> ${produto.categoria}</p>
        </div>
    `;
}

botaoBuscar.addEventListener("click", buscarProduto);