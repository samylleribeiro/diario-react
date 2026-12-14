function TelaCadastro({ salvar, salvas, mensagemCadastro, tipoMensagem, usuarioLogado }) {

    return (
 <div>
 <h2>Olá, {usuarioLogado.nome}! 💗</h2>
 
 <p>Escreva suas anotações abaixo:</p>
  {/* inputs */} 
<div id="escrever">
    <div>     
<label htmlFor="titulo-diario">Título:</label>
<input
    type="text"
    id="titulo-diario"
    placeholder="Título da anotação"
/>
   </div>
   <div>
<label htmlFor="texto-diario">Anotação:</label>
<textarea
    id="texto-diario"
    placeholder="Escreva sua Anotação"
/>
  </div>
</div>
{/* mendagens de erro ou sucesso */}
<p className={tipoMensagem}>
    {mensagemCadastro}
</p>
{/* botões */}       
<button id="btn-salvar" onClick={salvar}>✍️ Salvar Anotações</button>
<button id="ant-salvas" onClick={salvas}>📚 Minhas Anotações</button>

 </div>
    );

}

export default TelaCadastro;