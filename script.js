let valor = 0;

// CONTADOR + E -
function aumentar(){
    valor++;
    document.getElementById("valor").innerText = valor;
}

function diminuir(){
    if(valor > 0){
        valor--;
        document.getElementById("valor").innerText = valor;
    }
}

// ADICIONAR <p>
function adicionarP(){
    const texto = document.getElementById("textoP").value;

    if (texto === "") return;

    const p = document.createElement("p");
    p.innerText = texto;

    document.getElementById("container").appendChild(p);

    atualizarContador();

    document.getElementById("textoP").value = "";
}

// ATUALIZAR CONTADOR TOTAL
function atualizarContador(){
    const ps = document.querySelectorAll("#container p");

    let total = 0;

    ps.forEach(p => {
        const semEspacos = p.innerText.replace(/\s/g, "");
        total += semEspacos.length;
    });

    document.getElementById("contador").innerText = total;
}

// LISTA (UL / OL)
let listaAtual = null;

function adicionarLista() {
    const tipo = document.getElementById("tipoLista").value;
    const texto = document.getElementById("textoLista").value;

    if (texto === "") return;

    if (!listaAtual || listaAtual.tagName.toLowerCase() !== tipo) {
        listaAtual = document.createElement(tipo);
        document.getElementById("cont").appendChild(listaAtual);
    }

    const li = document.createElement("li");
    li.innerText = texto;

    listaAtual.appendChild(li);

    document.getElementById("textoLista").value = "";
}

// RESTE
function limparTudo(){
    // zera contador numérico (+ e -)
    valor = 0;
    document.getElementById("valor").innerText = 0;

    // remove todos os <p>
    document.getElementById("container").innerHTML = "";

    // remove todas as listas
    document.getElementById("cont").innerHTML = "";

    // zera contador de caracteres
    document.getElementById("contador").innerText = 0;

    // limpa inputs
    document.getElementById("textoP").value = "";
    document.getElementById("textoLista").value = "";

    // reseta controle da lista
    listaAtual = null;
}