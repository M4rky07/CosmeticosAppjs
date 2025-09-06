// Variável global
let itensCosmeticos = [];

const addCosmeticoTable = (cosmetico) => {
  let tabelaTbody = document.getElementById('tabelaCosmeticosTbody');
  let cosmeticoTr = `<tr>
    <th scope="row">${itensCosmeticos.length}</th>
    <td>${cosmetico.nome}</td>
    <td>${cosmetico.preco}</td>
    <td>${cosmetico.descricao}</td>
  </tr>`;
  tabelaTbody.insertAdjacentHTML('beforeend', cosmeticoTr);
};

const carregarTabela = () => {
  itensCosmeticos = JSON.parse(localStorage.getItem('itensCosmeticos')) ?? [];
  for (let cosmetico of itensCosmeticos) {
    addCosmeticoTable(cosmetico);
  }
};

const setPreparacaoFormValues = (nome = '', descricao = '', preco = '') => {
  document.querySelector('#cosmeticoNome').value = nome;
  document.querySelector('#cosmeticoDescricao').value = descricao;
  document.querySelector('#cosmeticoPreco').value = preco;
};

const handleSubmit = (event) => {
  event.preventDefault();

  let form = document.getElementById('formCadastrarCosmetico');
  let formData = new FormData(form);
  let cosmetico = Object.fromEntries(formData);

  // Salvar no array e localStorage
  itensCosmeticos.push(cosmetico);
  localStorage.setItem('itensCosmeticos', JSON.stringify(itensCosmeticos));

  // Atualizar tabela
  addCosmeticoTable(cosmetico);

  // Resetar form
  form.reset();
  setPreparacaoFormValues();

  // Fechar modal
  let modalElement = document.getElementById('modalCadastrarCosmetico');
  let modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
  modal.hide(); 
  
};

// Eventos
document.getElementById('formCadastrarCosmetico').onsubmit = handleSubmit;
document.body.onload = carregarTabela;
