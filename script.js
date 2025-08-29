document.addEventListener('DOMcontentloaded',function(){
const botaoDeAcesssibilidade= document.getElementById('botao-acesssibilidade')
const opcoesDeAcesssibilidade=document.getElementbyld('opcoes-acesssibilidade')


botaoDeAcesssibilidade.addEventlistener('clik',function(){
botaoDeAcesssibilidade.classList.toggle('rotacao-botao');
opcoesDeAcesssibilidade.classlist.toggle('apresenta-lista')
const botaoSelecionado =botaoDeAcesssibilidade.getAttribute('aria-expanded') ==='true';
botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)
})





const aumemtafonteBotao =document.getElementById('aumentar-fonte');
const diminuifonteBotao =document.getElementById('diminui-fonte');
const alternaContraste= document.getElementByld('alterna-contraste')
let tamanhoAtualfonte= 1;

aumentafonteBotao.addEventlistener('clik',function(){
tamanhoAtualfonte +=0.1;
document.body.style.fontSize = `${tamanhoAtualfonte}rem`


})

diminuifonteBotao.addEventlistener('clik',function(){
tamanhoAtualfonte +=0.1;
document.body.style.fontSize = `${tamanhoAtualfonte}rem`

})
alternaContraste.addEventlistener('click',function(){
  document.body.classList.toggle('alto-contraste')
})

})
ScrollReveal().reveal('#inicio',{delay:500});
ScrollReveal().reveal('#tropicalia',{delay:500});
ScrollReveal().reveal('#galeria',{delay:500});
ScrollReveal().reveal('#contato',{delay:500});














