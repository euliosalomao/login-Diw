const forms = document.getElementById("forms");
const getF = document.getElementById("list");
const content = document.getElementById("get-content");
const totalFuncionarios = document.getElementById("total-funcionarios");

function buscarFuncionarios() {
  const funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];
  return funcionarios;
}

function salvarFuncionarios(funcionarios) {
  localStorage.setItem("funcionarios", JSON.stringify(funcionarios));
}

function gerarId(funcionarios) {
  if (funcionarios.length === 0) {
    return 1;
  }

  const ids = funcionarios.map(function (funcionario) {
    return funcionario.id;
  });

  const maiorId = Math.max(...ids);

  return maiorId + 1;
}

function validarCampos(nome, email, cargo, departamento, senha) {
  if (nome === "") {
    alert("Informe seu nome.");
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Informe um e-mail válido.");
    return false;
  }

  if (cargo === "") {
    alert("Informe seu cargo.");
    return false;
  }

  if (departamento === "") {
    alert("Informe seu departamento.");
    return false;
  }

  if (senha.length < 6) {
    alert("A senha precisa ter pelo menos 6 caracteres.");
    return false;
  }

  return true;
}

function renderizarFuncionarios() {
  const funcionarios = buscarFuncionarios();

  content.innerHTML = "";

  totalFuncionarios.innerText = `Total de funcionários: ${funcionarios.length}`;

  if (funcionarios.length === 0) {
    content.innerHTML = `<p class="mensagem-vazia">Nenhum funcionário cadastrado.</p>`;
    return;
  }

  funcionarios.forEach(function (funcionario) {
    const card = document.createElement("div");
    card.classList.add("card-funcionario");

    card.innerHTML = `
      <h3>${funcionario.nome}</h3>
      <p><strong>E-mail:</strong> ${funcionario.email}</p>
      <p><strong>Cargo:</strong> ${funcionario.cargo}</p>
      <p><strong>Departamento:</strong> ${funcionario.departamento}</p>
    `;

    content.appendChild(card);
  });
}

forms.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("gmail").value.trim().toLowerCase();
  const cargo = document.getElementById("cargo").value.trim();
  const departamento = document.getElementById("departamento").value.trim();
  const senha = document.getElementById("senha").value.trim();

  const camposValidos = validarCampos(nome, email, cargo, departamento, senha);

  if (!camposValidos) {
    return;
  }

  const funcionarios = buscarFuncionarios();

  const emailJaExiste = funcionarios.some(function (funcionario) {
    return funcionario.email === email;
  });

  if (emailJaExiste) {
    alert("Esse e-mail já está cadastrado.");
    return;
  }

  const novoFuncionario = {
    id: gerarId(funcionarios),
    nome: nome,
    email: email,
    cargo: cargo,
    departamento: departamento,
    senha: senha
  };

  funcionarios.push(novoFuncionario);

  salvarFuncionarios(funcionarios);

  alert("Funcionário salvo com sucesso!");

  forms.reset();

  renderizarFuncionarios();
});

getF.addEventListener("click", function () {
  renderizarFuncionarios();
});

document.addEventListener("DOMContentLoaded", function () {
  renderizarFuncionarios();
});