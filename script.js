// ==============================================================================================================================//
//                  -----------------JOGO DO MARIOZIN-------------------------                                                   //
// ==============================================================================================================================//

let mario = document.querySelector('.mario');
let cano = document.querySelector('.cano');
let nuvem = document.querySelector('.nuvem');
let telaFin = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar')

console.log('=== PARADA 01 ===');
console.log('mario', mario);
console.log('cano', cano);
console.log('nuvem', nuvem);
console.log('botão', botaoReiniciar);

function pular(){
    mario.classList.add('pular')

    setTimeout(function(){

        mario.classList.remove('pular')
    }, 500)
}

document.addEventListener('keydown', function(){
    console.log('tecla pressionada! chamando função pular()');
    
    pular()
})

console.log('===== INICIANDO O LOOP DO JOGO =====')
console.log('Agora o jogo vai começar a verificar a colisão. . . .');

let loopDoJogo = setInterval (function(){
    let posicaoCano = cano.offsetLeft

    let posicaoMario = +window.getComputedStyle(mario).bottom.replace('px', '')

    console.log('cano:', posicaoCano, 'Mario', posicaoCano)

    if (posicaoCano <= 100 && posicaoCano > 0 && posicaoMario < 60){
        console.log('=== COLISÂO DETECTADA! ===');
        console.log('Cano na posição', posicaoCano);
        console.log('Mario na posição', posicaoMario);
        console.log('Fim de jogo!',);
        
        cano.style.animation = 'none;'
        cano.style.left = posicaoCano + 'px'

        cano.style.animation = 'none'
        cano.style.bottom = 'px'
        
        cano.style.animation = 'none'
        cano.style.left = posicaoCano + 'px'
        
        
        mario.style.animation = 'none'
        mario.style.bottom = posicaoMario + 'px'

       
        mario.src = './img/raiva.gif'
        mario.style.width = '1000px'

        telaFin.style.visibility = 'visible'

        clearInterval(loopDoJogo)
        

        
        
        
    }
}, 10)

function reiniciarJogo(){
    console.log('=== REINICIANDO JOGO ===')

    telaFin.style.visibility = 'hidden';

    cano.style.animation = 'mexerCano 1.5s infinite linear';
    cano.style.left = '';

    mario.src = './img/monkey.gif';
    mario.style.width = '130px';
    mario.style.bottom = '0px';
    mario.style.animation = '';

    loopDoJogo = setInterval(function(){
        let posicaoCano = cano.offsetLeft;
        let posicaoMario = +window.getComputedStyle(mario).bottom.replace('px', '')

        if(posicaoCano <= 100 && posicaoCano > 0 && posicaoMario < 60) {
            console.log('===== COLISÃO NO JOGO REINICIANDO');

            cano.style.animation = 'none';
            cano.style.left = posicaoCano + 'px';

            mario.style.animation = 'none';
            mario.style.bottom = posicaoMario + 'px';
            mario.src = './img/raiva.gif';
            mario.style.width = '1000px';

            telaFin.style.visibility = 'visible'

            clearInterval(loopDoJogo);
        
    }   
}, 10)
}
    

    botaoReiniciar.addEventListener('click', function(){
        console.log('Botão Reiniciar Clicado!');
        reiniciarJogo();
    })

