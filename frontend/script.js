const API_URL = '/api/usuarios';

const form = document.getElementById('formUsuario');
const listaUsuarios = document.getElementById('listaUsuarios');
const mensagem = document.getElementById('mensagem');
const btnAtualizar = document.getElementById('btnAtualizar');

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

async function listarUsuarios() {
  try {
    const resposta = await fetch(API_URL);
    const usuarios = await resposta.json();

    listaUsuarios.innerHTML = '';

    usuarios.forEach(usuario => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${usuario.id}</td>
        <td>${usuario.nome}</td>
        <td>${usuario.email}</td>
        <td>${new Date(usuario.criado_em).toLocaleString('pt-BR')}</td>
      `;
      listaUsuarios.appendChild(tr);
    });
  } catch (error) {
    mostrarMensagem('Erro ao carregar usuários.', 'erro');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  try {
    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      mostrarMensagem(dados.erro || 'Erro ao cadastrar usuário.', 'erro');
      return;
    }

    mostrarMensagem(dados.mensagem, 'sucesso');
    form.reset();
    listarUsuarios();
  } catch (error) {
    mostrarMensagem('Erro de comunicação com a API.', 'erro');
  }
});

btnAtualizar.addEventListener('click', listarUsuarios);

listarUsuarios();
