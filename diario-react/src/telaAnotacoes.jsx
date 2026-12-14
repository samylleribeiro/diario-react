function TelaAnotacoes({anotacoes,excluirAnotacao}) {

    return (
 <div>

    <h2>Anotações 💗</h2>

<ul id="lista-de-anotacoes">
    {/* mapeia todas as anotaçoes */} 
     {/*cria um botão excluir para cada anotação salva */} 
{anotacoes.map((anotacao, index) => (
    <li key={index}>
        <span>
    📅 {anotacao.data} | {anotacao.titulo}: {anotacao.texto}
       </span>
    <button onClick={() => excluirAnotacao(index)}>
        🗑️
    </button>  
    
    </li>
))}
</ul>
 </div>
    );

}
export default TelaAnotacoes;