const projeto=[
{nome:"exercicio1", descricao:"Sobre Mim"},
{nome:"exercicio2", descricao:"Meus Projetos"},
]
const secao= document.getElementById("projetos-container")
projeto.forEach(function(projeto){
    const div= document.createElement("div")
    div.className="projeto"
    div.innerHTML=`<h3>${projeto.nome}</h3><p>${projeto.descricao}</p>`
    secao.appendChild(div)
})
