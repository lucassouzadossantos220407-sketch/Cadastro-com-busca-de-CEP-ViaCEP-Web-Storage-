//1. ouvir o evento de quando sair do campo CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
  const cepInformado = evento.target.value.replace(/\D/g, "");

  //2. validar a quantidade de números no CEP
  if (cepInformado.length !== 8) {
    console.log("CEP inválido");
    return;
  }

  //3. fazer busca de CEP no ViaCEP
  //3.1 promessa de que o fetch vai buscar esse recurso
  fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {
      //3.2 processamento da página
      if (data.erro) {
        alert("CEP não encontrado");
        return;
      }

      document.getElementById("rua").value = data.logradouro;
      document.getElementById("bairro").value = data.bairro;
      document.getElementById("cidade").value = data.localidade;
      document.getElementById("estado").value = data.uf;
    })
    .catch(error => console.error("Erro ao buscar o CEP:", error));
});

//salvamento de dados
document.getElementById("formCadastro").addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  const endereco = {
    cep: document.getElementById("cep").value,
    rua: document.getElementById("rua").value,
    numero: document.getElementById("numero").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value
  };

  localStorage.setItem("endereco", JSON.stringify(endereco));
  alert("Endereço salvo");
});

// recuperar dados salvos ao abrir a página
const salvo = localStorage.getItem("endereco");

if (salvo) {
  const endereco = JSON.parse(salvo);

  document.getElementById("cep").value = endereco.cep;
  document.getElementById("rua").value = endereco.rua;
  document.getElementById("numero").value = endereco.numero;
  document.getElementById("bairro").value = endereco.bairro;
  document.getElementById("cidade").value = endereco.cidade;
  document.getElementById("estado").value = endereco.estado;
}