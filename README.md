# 📍 Cadastro com Busca Automática de CEP 🚀

✨ Formulário de endereço que se preenche sozinho a partir do CEP, usando a API do ViaCEP e salvando os dados no navegador.

## 🎯 Sobre o projeto

 Preencher rua, bairro, cidade e estado em todo cadastro é cansativo.

💡 Neste projeto o usuário digita **só o CEP** e o restante do endereço aparece automaticamente.

🛠️ Feito em **JavaScript puro**, sem frameworks, para praticar eventos, consumo de API e armazenamento no navegador.

## ✨ Funcionalidades

- ⚡ Preenchimento automático de rua, bairro, cidade e UF ao sair do campo de CEP
- ✅ Validação do CEP (com ou sem hífen, 8 dígitos)
- 🚫 Aviso quando o CEP não é encontrado
- 🛡️ Tratamento de erros de rede com `.catch`
- 💾 Salvamento do endereço no `localStorage`
- 🔄 Recuperação dos dados salvos ao abrir a página

## 🧠 O que eu pratiquei

- 🖱️ Eventos (`blur`, `submit`) e o objeto `evento`
- 🌐 Consumo de API com `fetch`, Promises, `.then` e `.catch`
- 📦 JSON com `response.json()`, `JSON.stringify` e `JSON.parse`
- 🧩 Manipulação do DOM com `getElementById` e `.value`
- 🔍 Expressões regulares com `.replace(/\D/g, "")`
- 💽 Web Storage com `setItem` e `getItem`
- 🐞 Depuração pelo console e pelo DevTools

## ⚙️ Como funciona

1. ⌨️ O usuário digita o CEP e sai do campo (evento `blur`)
2. 🔢 O JavaScript limpa o texto e confere se tem 8 dígitos
3. 🌐 O `fetch` consulta o ViaCEP
4. 📮 Se o CEP existir, os campos são preenchidos. Se não, aparece um alerta
5. 💾 Ao clicar em "Cadastrar", o endereço é salvo no `localStorage`

### 💻 Trecho principal

```javascript
fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
  .then(response => response.json())
  .then(data => {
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
```

## 🚀 Como executar

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO
```

Depois é só abrir o `index.html` no navegador. 🎉

📶 É preciso ter internet para a busca de CEP funcionar.

## 📁 Estrutura

```
├── 📄 index.html   # formulário de cadastro
├── 📜 script.js    # eventos, fetch e localStorage
└── 📘 README.md
```

## 🗺️ Próximos passos

- [ ] 🎭 Máscara automática no campo de CEP
- [ ] 💬 Trocar os `alert` por mensagens na página
- [ ] 🎨 Estilização com CSS
- [ ] ⏳ Refatorar com `async/await`

---

Feito com 💻, ☕ e muito `console.log` durante meus estudos de JavaScript.
