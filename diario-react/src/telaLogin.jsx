function TelaLogin({ login, cadastrar , mensagemLogin, tipoMensagem }) {

    return (
 <div>
            <h1>Meu Diário 💗</h1>
  {/* inputs */} 
<div id="inputs-login">
    <div>        
<label htmlFor="nome-usuario">Nome:</label>
<input
    type="text"
    id="nome-usuario"
    placeholder="Digite seu nome de usuário"
/>
 </div>
 <div>
<label htmlFor="senha-usuario">Senha:</label>
<input
    type="password"
    id="senha-usuario"
    placeholder="Digite sua senha"
/>
  </div>
</div>
{/* mensagem de erro ou sucesso */}
<p className={tipoMensagem}>
    {mensagemLogin}
</p>
{/* botões */}       
<button id="btn-login"  onClick={login}>Login</button>
<button id="btn-cadastro" onClick={cadastrar}>Cadastrar</button>

 </div>
    );

}

export default TelaLogin;