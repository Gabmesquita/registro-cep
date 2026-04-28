console.log("JS funfa");

const form = document.getElementById("form");
const cepInput = document.getElementById("cep");

// Campos
const campos = ["nome", "cep", "rua", "bairro", "cidade", "estado"];

// Fetch / CEP
cepInput.addEventListener("blur", async () => {
  let cep = cepInput.value.replace(/\D/g, "");

  if (cep.length !== 8) return;

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      alert("CEP não encontrado.");
      return;
    }

    document.getElementById("rua").value = data.logradouro;
    document.getElementById("bairro").value = data.bairro;
    document.getElementById("cidade").value = data.localidade;
    document.getElementById("estado").value = data.uf;

    salvarDados();

  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
  }
});

// Salvar no LocalStorage
function salvarDados() {
  const dados = {};

  campos.forEach(id => {
    dados[id] = document.getElementById(id).value;
  });

  localStorage.setItem("cadastro", JSON.stringify(dados));
}

// Restaurar dados ao carregar página
function restaurarDados() {
  const dados = JSON.parse(localStorage.getItem("cadastro"));

  if (!dados) return;

  campos.forEach(id => {
    if (dados[id]) {
      document.getElementById(id).value = dados[id];
    }
  });
}

// Salvar ao enviar formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();
  salvarDados();
  alert("Dados salvos!");
});

// Salvar automaticamente ao digitar
campos.forEach(id => {
  document.getElementById(id).addEventListener("input", salvarDados);
});

// Inicialização
restaurarDados();