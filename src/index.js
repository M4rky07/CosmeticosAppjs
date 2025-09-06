const cards_container = document.getElementById('container-cards');

let itens_card = [
    {titulo: 'Perfume', texto: 'Fragrância incrível', preco:'R$ 90,00', img: './assets/imagem/perfume_batom.jpg' },
    {titulo: 'Batom', texto: 'Cores vibrantes', preco:'R$ 25,00', img: './assets/imagem/batom2.jpg' },
    {titulo: 'Shampoo', texto: 'Cabelos mais fortes', preco:'R$ 40,00', img: './assets/imagem/shampoo3.jpg' },
    {titulo: 'Óleo Corporal', texto: 'Pele macia e perfumada', preco:'R$ 50,00', img: './assets/imagem/oleo.jpg' },
    {titulo: 'Base', texto: 'Cobertura uniforme', preco:'R$ 60,00', img: './assets/imagem/base.jpg' },
    {titulo: 'Esmalte', texto: 'Unhas perfeitas', preco:'R$ 15,00', img: './assets/imagem/esmalte.jpg' }, 
];

let row = null

for(let i = 0; i < itens_card.length; i++){
    if(i % 3 === 0){
            row = document.createElement('div');
            row.classList.add('row', 'mb-4');
            cards_container.appendChild(row);
        };

        row.insertAdjacentHTML('beforeend', `
            <div class="col-md-4">
                <div class="card">
                    <img src="${itens_card[i].img}" class="card-img-top" alt="${itens_card[i].titulo}">
                    <div class="card-body"style=background-color:#FFFAF0;>
                        <h5 class="card-title">${itens_card[i].titulo}</h5>
                        <p class="card-text">${itens_card[i].texto}</p>
                        <p class="card-text"><strong>${itens_card[i].preco}</strong></p>
                       <a href="#" class="btn btn-primary btn-comprar" 
                      data-bs-toggle="modal" 
                      data-bs-target="#meuModal">
                      Comprar </a>

                    </div>
                </div>
            </div>
        `);
};


// Evento para preencher o modal dinamicamente
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("btn-comprar")) {
    const card = e.target.closest(".card");
    const titulo = card.querySelector(".card-title").innerText;
    const texto = card.querySelectorAll(".card-text")[0].innerText;
    const preco = card.querySelector("strong").innerText;
    const img = card.querySelector("img").src;

    // Atualiza os elementos do modal
    document.querySelector("#meuModal .modal-title").innerText = titulo;
    document.getElementById("modal-texto").innerText = texto;
    document.getElementById("modal-preco").innerText = preco;
    document.getElementById("modal-img").src = img;
  }
});

    