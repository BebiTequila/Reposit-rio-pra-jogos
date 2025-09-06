// Dados do jogo: cada item tem a 'term' (pergunta) e a 'correct' (definição correta)
questionEl.textContent = `${current.term}: ${current.term === 'Requisitos' ? 'Por finalidade define requisitos' : ''}`;


// NOTE: The user requested that the machine "apresentar a definição dos termos" —
// interpretation: we present the TERM and the user must pick its exact definition.
// Therefore we show the term as the question heading and the options containing definitions.
questionEl.textContent = `${current.term}`;


// cria botões de opções
current.options.forEach(opt => {
const btn = document.createElement('button');
btn.className = 'option-btn';
btn.type = 'button';
btn.textContent = opt;
btn.onclick = () => handleAnswer(btn, opt, current.correct);
optionsEl.appendChild(btn);
});
}


function handleAnswer(btn, selected, correct){
// desabilita todas as opções
Array.from(optionsEl.children).forEach(b => b.disabled = true);


const isRight = selected === correct;
if(isRight){
score++;
scoreEl.textContent = `Acertos: ${score}`;
showTemporaryBg('success');
feedbackEl.textContent = 'Correto!';
} else {
showTemporaryBg('error');
feedbackEl.textContent = `Errado! Resposta correta: "${correct}"`;
}


// avança após breve intervalo
setTimeout(() => {
currentIndex++;
showQuestion();
}, 900);
}


function showTemporaryBg(type){
const orig = getComputedStyle(document.documentElement).getPropertyValue('--bg') || '#2b2b2b';
if(type === 'success'){
document.body.style.background = 'rgb(76,175,80)'; // verde
} else {
document.body.style.background = 'rgb(229,57,53)'; // vermelho
}
setTimeout(()=>{
document.body.style.background = orig;
},600);
}


function finishGame(){
endText.textContent = `Fim de jogo! Você acertou ${score} de ${questions.length} perguntas.`;
endScreen.classList.remove('hidden');
}


retryBtn.addEventListener('click', ()=>{
initGame();
});
quitBtn.addEventListener('click', ()=>{
endScreen.classList.add('hidden');
feedbackEl.textContent = 'Jogo encerrado. Obrigado por jogar!';
// não reiniciar
});


// inicializa quando carregar
window.addEventListener('load', ()=>{
initGame();
});