const modal = document.querySelector('.modal-container');
const tbody = document.querySelector('#tbody');
const sNome = document.querySelector('#m-nome');
const sFuncao = document.querySelector('#m-funcao');
const sSalario = document.querySelector('#m-salario');
const btnSalvar = document.querySelector('#btnSalvar');
const btnNew = document.querySelector('#new');

let itens = [];
let id = null;

/* ================= MODAL ================= */

function openModal(edit = false, index = null) {
modal.classList.add('active');

if (edit) {
sNome.value = itens[index].nome;
sFuncao.value = itens[index].funcao;
sSalario.value = itens[index].salario;
id = index;
} else {
sNome.value = '';
sFuncao.value = '';
sSalario.value = '';
id = null;
}
}

function closeModal() {
modal.classList.remove('active');
}

/* fechar ao clicar fora */
modal.addEventListener('click', (e) => {
if (e.target.classList.contains('modal-container')) {
closeModal();
}
});

/* abrir modal */
btnNew.addEventListener('click', () => openModal());

/* ================= CRUD ================= */

function editItem(index) {
openModal(true, index);
}

function deleteItem(index) {
itens.splice(index, 1);
setItensBD();
loadItens();
}

function insertItem(item, index) {
const tr = document.createElement('tr');

const tdNome = document.createElement('td');
tdNome.textContent = item.nome;

const tdFuncao = document.createElement('td');
tdFuncao.textContent = item.funcao;

const tdSalario = document.createElement('td');
tdSalario.textContent = `${item.salario} Kz`;

const tdEdit = document.createElement('td');
tdEdit.classList.add('acao');

const btnEdit = document.createElement('button');
btnEdit.innerHTML = "<i class='bx bx-edit'></i>";
btnEdit.addEventListener('click', () => editItem(index));

tdEdit.appendChild(btnEdit);

const tdDelete = document.createElement('td');
tdDelete.classList.add('acao');

const btnDelete = document.createElement('button');
btnDelete.innerHTML = "<i class='bx bx-trash'></i>";
btnDelete.addEventListener('click', () => deleteItem(index));

tdDelete.appendChild(btnDelete);

tr.appendChild(tdNome);
tr.appendChild(tdFuncao);
tr.appendChild(tdSalario);
tr.appendChild(tdEdit);
tr.appendChild(tdDelete);

tbody.appendChild(tr);
}

/* ================= SALVAR ================= */

btnSalvar.addEventListener('click', (e) => {
e.preventDefault();

const nome = sNome.value.trim();
const funcao = sFuncao.value.trim();
const salario = Number(sSalario.value);

if (!nome || !funcao || salario <= 0) {
alert('Preencha os dados corretamente!');
return;
}

if (id !== null) {
itens[id] = { nome, funcao, salario };
} else {
itens.push({ nome, funcao, salario });
}

setItensBD();
closeModal();
loadItens();
});

/* ================= STORAGE ================= */

function getItensBD() {
return JSON.parse(localStorage.getItem('dbfunc')) ?? [];
}

function setItensBD() {
localStorage.setItem('dbfunc', JSON.stringify(itens));
}

/* ================= LOAD ================= */

function loadItens() {
itens = getItensBD();
tbody.innerHTML = '';

itens.forEach((item, index) => {
insertItem(item, index);
});
}

loadItens();
