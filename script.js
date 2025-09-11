let dados = [];
let indiceAtual = 0;
// Carregar os dados do JSON
fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
        dados = [
            { nome: corpo.nome, album: corpo.album, style: corpo.style, price: corpo.price, image: corpo.image },
            { nome: corpo.nome2, album: corpo.album2, style: corpo.style2, price: corpo.price2, image: corpo.image2 },
            { nome: corpo.nome3, album: corpo.album3, style: corpo.style3, price: corpo.price3, image: corpo.image3 }
        ];

        mostrarItem(indiceAtual);
        console.log(dados)
    });

function mostrarItem(indice) {
    document.getElementById('nome').innerHTML = `<h2>${dados[indice].nome}</h2>`;
    document.getElementById('imagem').innerHTML = dados[indice].image;
    document.getElementById('disco').innerHTML = `<p><b>Álbum:</b> ${dados[indice].album}</p>`;
    document.getElementById('estilo').innerHTML = `<p><b>Estilo:</b> ${dados[indice].style}</p>`;
    document.getElementById('preco').innerHTML = `<p><b>Preço:</b> ${dados[indice].price}</p>`;
}

function trocarItem(valor) {
    indiceAtual = parseInt(valor);
    mostrarItem(indiceAtual);
}

function compra() {
    indiceAtual++
    console.log("Parabéns! Você comprou o item " + indiceAtual )
    Swal.fire({
        title: "Comprou!",
        text: dados[indiceAtual].album,
        icon: "success"
    });
    indiceAtual--

}
