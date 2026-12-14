import { useState, useEffect } from 'react'
import TelaLogin from "./telaLogin";
import TelaCadastro from "./telaCadastro";
import TelaAnotacoes from "./telaAnotacoes";
import './App.css'

function App() {
  // constante para mudar de tela
const [telaAtual, setTelaAtual] = useState("login");
// aceita mais de um usuário
const [usuarios, setUsuarios] = useState(() => {
    const usuariosSalvos = localStorage.getItem("usuarios");

    return usuariosSalvos ? JSON.parse(usuariosSalvos) : [];
});
// dados do usuário logado
const [usuarioLogado, setUsuarioLogado] = useState(null);
// guarda as anotações
const [anotacoes, setAnotacoes] = useState([]);

// função para o botão de cadastro
function cadastrar() {
    // Pega os valores digitados nos inputs
let nomeUsuario = document.getElementById("nome-usuario").value.trim();    
let senhaUsuario = document.getElementById("senha-usuario").value.trim();   
 // Validação para não permitir campos vazios
if (nomeUsuario === "" || senhaUsuario === "") {
setMensagemLogin("Por favor, preencha todos os campos para se cadastrar!");
setTipoMensagem("erro");
desaparecerMensagemLogin();
    return; 
}
// Verifica se o usuário já está cadastrado
// usuario - lista de usuário
//some - verifica se existe algum usuário que atende à condição.
// usuario.nome === nomeUsuario: verifica se o nome já está cadastrado.
if (usuarios.some(usuario => usuario.nome === nomeUsuario)) {
setMensagemLogin("Este nome de usuário já está cadastrado! Por favor, escolha outro!");
setTipoMensagem("erro");
    desaparecerMensagemLogin();
    limparCampos();
    return;
}

// salva os dados no localStorage
const novosUsuarios = [
    ...usuarios,
    {
        nome: nomeUsuario,
        senha: senhaUsuario
    }
];

setUsuarios(novosUsuarios);

localStorage.setItem("usuarios", JSON.stringify(novosUsuarios));

setMensagemLogin("Cadastro realizado, faça seu login!");
setTipoMensagem("sucesso");
desaparecerMensagemLogin();
limparCampos();
}

// função para o botão de login
function login() {
    // Pega os valores digitados nos inputs
let nomeUsuarioDigitado = document.getElementById("nome-usuario").value.trim();
let senhaUsuarioDigitada = document.getElementById("senha-usuario").value.trim();

// Validação para não permitir campos vazios
if (nomeUsuarioDigitado === "" || senhaUsuarioDigitada === "") {
setMensagemLogin("Por favor, preencha todos os campos para realizar o login!");
setTipoMensagem("erro");
desaparecerMensagemLogin();
    return;
}
// Verifica se os dados correspondem aos cadastrados
const usuarioEncontrado = usuarios.find(usuario =>
    usuario.nome === nomeUsuarioDigitado &&
    usuario.senha === senhaUsuarioDigitada
);
// Verifica se existe algum usuário cadastrado
if (usuarios.length === 0) {
setMensagemLogin("Nenhum usuário cadastrado. Por favor, cadastre-se primeiro!");
setTipoMensagem("erro");
    desaparecerMensagemLogin();
    limparCampos();
    return;
}

if (usuarioEncontrado) {
    // Login bem-sucedido
    setTelaAtual("cadastro");
    limparCampos();
    desaparecerMensagemLogin();
    setUsuarioLogado(usuarioEncontrado);
} else {
    // Login falhou
setMensagemLogin("Nome de usuário ou senha incorretos. Por favor, tente novamente!");
setTipoMensagem("erro");
desaparecerMensagemLogin();
limparCampos();
}
} 
// função do botão de salvar anotação
function salvar() {
    // 1. Pegamos o input do titulo e do texto
    let inputTitulo = document.getElementById("titulo-diario");
    let inputTexto = document.getElementById("texto-diario");
   // .value.trim() remove espaços em branco
    let tituloDigitado = inputTitulo.value.trim();
    let anotacaoDigitada = inputTexto.value.trim();

    // 2. Validação não salva se um dos campos estiver vazio
    if (tituloDigitado === "" ||   anotacaoDigitada === "") {
    setMensagemCadastro("Por favor, preencha o título e a anotação para salvá-la!");
    setTipoMensagem("erro");
    desaparecerMensagemCadastro();
        return; 
    }
    //  Capturar a data e hora no DD/MM/AAAA
    let dataAtual = new Date().toLocaleDateString("pt-BR"); 
    //Cria o "pacotinho" com os dois textos e data atual para mandar pro navegador 
    let pacoteAnotacao = {
        titulo: tituloDigitado,
        texto: anotacaoDigitada,
        data: dataAtual 
    };

    // 9. chama a função que salva no navegador
    salvarNoNavegador(pacoteAnotacao);

    // 9. Limpar os campos
    inputTitulo.value = "";
    inputTexto.value = "";
    inputTitulo.focus();   // foca no título
}

// função que salva no navegador
function salvarNoNavegador(objetoParaSalvar) {
 let chaveAnotacoes = `anotacoes_${usuarioLogado.nome}`;   
 let minhasAnotacoes = JSON.parse(localStorage.getItem(chaveAnotacoes)) || [];

minhasAnotacoes.push(objetoParaSalvar);
localStorage.setItem(chaveAnotacoes, JSON.stringify(minhasAnotacoes));
setAnotacoes(minhasAnotacoes);

setMensagemCadastro("Anotação salva com sucesso!");
setTipoMensagem("sucesso");
desaparecerMensagemCadastro();
}
// função para o botão de minhas anotações
function salvas() {
    // troca de tela
    setTelaAtual("anotacoes");
   // pega o nome do usuário logado
    let chaveAnotacoes = `anotacoes_${usuarioLogado.nome}`;
   // pega as anotações salvas
    let anotacoesSalvas = JSON.parse(localStorage.getItem(chaveAnotacoes)) || [];

    setAnotacoes(anotacoesSalvas);
}
// função para excluir anotação
// index - busca a posição da anotação
function excluirAnotacao(index) {
let novasAnotacoes = [...anotacoes]; // cria uma cópia da lista atual
let chaveAnotacoes = `anotacoes_${usuarioLogado.nome}`;  // cada usuário suas anotações
novasAnotacoes.splice(index, 1); // Remove do array na posição correta (apaga no navegador)
setAnotacoes(novasAnotacoes); // atualiza a lista 
localStorage.setItem(chaveAnotacoes, JSON.stringify(novasAnotacoes)); // Salva o array atualizado
}
// função para o botão voltar
function voltar() {
    if (telaAtual === "cadastro") {
        setTelaAtual("login");
    }

    if (telaAtual === "anotacoes") {
        setTelaAtual("cadastro");
    }
}
// função para limpar os campos de login e cadastro
function limparCampos() {
    document.getElementById("nome-usuario").value = "";
    document.getElementById("senha-usuario").value = "";
}
// função para apagar mensagem de erro ou sucesso
function desaparecerMensagemLogin() {
    setTimeout(function() {
        setMensagemLogin("");
    }, 3000);
}
function desaparecerMensagemCadastro() {
    setTimeout(function() {
        setMensagemCadastro("");
    }, 3000);
}
// função para modo noturno
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
    }
}
// recupera se estava com o modo noturno ativado ou não
useEffect(() => {
    if (localStorage.getItem("modoEscuro") === "ativado") {
        document.body.classList.add("dark-mode");
        document.getElementById("btn-noturno").innerText = "☀️";
    }
}, []);
// guarda a mensagem 
const [mensagemLogin, setMensagemLogin] = useState("");
const [mensagemCadastro, setMensagemCadastro] = useState("");
// guarda o tipo de mensagem sucesso ou erro
const [tipoMensagem, setTipoMensagem] = useState("");
// cuida da troca de telas
return (
    <div>
          {/* Se não estiver na tela de login mostra o botão de voltar */} 
        <header>
            {telaAtual !== "login" && (
                <button id="btn-voltar" onClick={voltar}>←</button>
            )}
            {/* Botão noturno nas 3 telas */}
            <button id="btn-noturno" onClick={toggleDarkMode}>🌙</button>
        </header>
        {/* Tela atual for login*/} 
        {telaAtual === "login" && (
            <TelaLogin
                login={login}
                cadastrar={cadastrar}
                mensagemLogin={mensagemLogin}
                tipoMensagem={tipoMensagem}
            />
        )}
        {/* Tela atual for cadastro*/} 
        {telaAtual === "cadastro" && (
            <TelaCadastro
                salvar={salvar}
                salvas={salvas}
                mensagemCadastro={mensagemCadastro}
                tipoMensagem={tipoMensagem}
                usuarioLogado={usuarioLogado}
            />
        )}
        {/* Tela atual for anotacoes*/} 
        {telaAtual === "anotacoes" && (
            <TelaAnotacoes
                anotacoes={anotacoes}
                excluirAnotacao={excluirAnotacao}
            />
        )}
    </div>
);
}

export default App;