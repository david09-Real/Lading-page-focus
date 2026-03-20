function mostrar(secao){
    let secoes = document.querySelectorAll(".secao");
    secoes.forEach(function(div){
        div.classList.remove("ativa");
    });
    document.getElementById(secao).classList.add("ativa");
}