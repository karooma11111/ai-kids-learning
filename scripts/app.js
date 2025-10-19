// ...existing code...
(() => {
  // Provided robot speech
  const ROBOT_SPEECH = "Hello, young tech explorers! Have you ever wished you had a robot friend who could learn, play, and help you? That's a lot like Artificial Intelligence, or AI! AI isn't magic—it's a super-smart computer brain that can do amazing things.";

  // Basic routing
  const panels = {
    landing: document.getElementById('landing'),
    lessons: document.getElementById('lessons'),
    quiz: document.getElementById('quiz'),
    games: document.getElementById('games')
  };
  function showPanel(name){
    Object.values(panels).forEach(p=>p.classList.remove('active'));
    panels[name].classList.add('active');
  }

  // Nav
  document.getElementById('btn-lessons').addEventListener('click', ()=>showPanel('lessons'));
  document.getElementById('btn-quiz').addEventListener('click', ()=>showPanel('quiz'));
  document.getElementById('btn-games').addEventListener('click', ()=>showPanel('games'));

  // Intro modal
  const introModal = document.getElementById('intro-modal');
  const introVideo = document.getElementById('intro-video');
  document.getElementById('play-intro').addEventListener('click', ()=> {
    introModal.classList.remove('hidden');
    introModal.setAttribute('aria-hidden','false');
    introVideo.currentTime = 0;
    introVideo.play().catch(()=>{/* autoplay blocked sometimes */});
  });
  document.getElementById('close-intro').addEventListener('click', ()=> {
    introVideo.pause();
    introModal.classList.add('hidden');
    introModal.setAttribute('aria-hidden','true');
  });

  // Robot speech using Web Speech API (en-GB preferred)
  document.getElementById('speak-intro').addEventListener('click', () => speakText(ROBOT_SPEECH));
  function speakText(text){
    if(!('speechSynthesis' in window)) return alert('Speech not supported in this browser.');
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    utter.pitch = 1.0;
    // try to pick a British voice
    const voices = speechSynthesis.getVoices();
    const british = voices.find(v=>/gb|uk|english.*uk/i.test(v.lang) || /Google UK|UK/.test(v.name));
    if(british) utter.voice = british;
    // if voices not loaded yet, wait briefly
    if(voices.length === 0){
      speechSynthesis.onvoiceschanged = () => {
        const v2 = speechSynthesis.getVoices().find(v=>/gb|uk|english.*uk/i.test(v.lang));
        if(v2) utter.voice = v2;
        speechSynthesis.speak(utter);
      };
    } else {
      speechSynthesis.speak(utter);
    }
  }

  // QUIZ: simple inline questions (you can expand in data files)
  const quizData = [
    { q: "Is AI like a magic spell or a computer program that learns from examples?", a: "computer" },
    { q: "What do machines look at to learn? (data, cookies, or pillows)", a: "data" },
    { q: "Can AI help you draw pictures, play games, and answer questions? (yes/no)", a: "yes" }
  ];
  const quizArea = document.getElementById('quiz-area');
  const quizStart = document.getElementById('quiz-start');
  const quizResult = document.getElementById('quiz-result');

  function renderQuizQuestion(idx){
    quizArea.innerHTML = '';
    const item = quizData[idx];
    const card = document.createElement('div'); card.className='quiz-card';
    const q = document.createElement('div'); q.innerHTML = `<strong>Q${idx+1}.</strong> ${item.q}`;
    card.appendChild(q);

    const input = document.createElement('input');
    input.placeholder = "Type your answer here";
    input.style.padding = "10px"; input.style.width="100%"; input.style.marginTop="10px"; input.style.borderRadius="8px";
    card.appendChild(input);

    const submit = document.createElement('button'); submit.textContent='Check';
    submit.className='primary'; submit.style.marginTop='10px';
    submit.addEventListener('click', () => {
      const ans = (input.value||'').trim().toLowerCase();
      if(ans === item.a){
        input.style.border = '2px solid #1bc864';
        speakText("Correct! Well done.");
        nextQuestion();
      } else {
        input.style.border = '2px solid #ff6060';
        speakText("Try again! You can do it.");
      }
    });
    card.appendChild(submit);
    quizArea.appendChild(card);
  }
  let qIndex = 0;
  function nextQuestion(){
    qIndex++;
    if(qIndex >= quizData.length){
      quizArea.innerHTML = '<div class="quiz-card"><h3>Great job!</h3><p>You finished the quiz.</p></div>';
      quizResult.textContent = 'Score: Completed';
      speakText("Amazing! You finished the quiz, little explorer.");
      qIndex = 0;
    } else {
      renderQuizQuestion(qIndex);
    }
  }
  quizStart.addEventListener('click', ()=> {
    qIndex = 0; quizResult.textContent = '';
    renderQuizQuestion(qIndex);
  });

  // Simple Memory Game (3x2)
  const images = ['🤖','🧠','🔍','🤖','🧠','🔍']; // pairs
  const board = document.getElementById('memory-board');
  const scoreEl = document.getElementById('memory-score');
  const restartBtn = document.getElementById('restart-memory');
  let firstCard = null, secondCard = null, lock = false, matches = 0;

  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a; }
  function buildBoard(){
    board.innerHTML='';
    const deck = shuffle(images.slice());
    matches = 0; updateScore();
    deck.forEach((sym, i) => {
      const c = document.createElement('div'); c.className='card'; c.dataset.symbol = sym; c.textContent = '';
      c.addEventListener('click', ()=> flipCard(c));
      board.appendChild(c);
    });
  }
  function flipCard(card){
    if(lock || card === firstCard || card.classList.contains('flipped')) return;
    card.classList.add('flipped'); card.textContent = card.dataset.symbol;
    if(!firstCard) { firstCard = card; return; }
    secondCard = card; lock = true;
    if(firstCard.dataset.symbol === secondCard.dataset.symbol){
      matches++;
      updateScore();
      speakText("Nice match!");
      setTimeout(()=> {
        firstCard.style.visibility='hidden';
        secondCard.style.visibility='hidden';
        resetTurn();
      }, 700);
    } else {
      speakText("Not quite, try again.");
      setTimeout(()=> {
        firstCard.classList.remove('flipped'); firstCard.textContent='';
        secondCard.classList.remove('flipped'); secondCard.textContent='';
        resetTurn();
      }, 900);
    }
  }
  function resetTurn(){ firstCard=null; secondCard=null; lock=false; if(matches === images.length/2){ speakText("You found all the pairs! Great job!"); } }
  function updateScore(){ scoreEl.textContent = `Matches: ${matches}` }

  restartBtn.addEventListener('click', buildBoard);

  // Init
  buildBoard();

  // Small friendly hint button behaviour
  document.querySelectorAll('.toast-btn').forEach(b => {
    b.addEventListener('click', e => {
      const msg = e.target.dataset.message || 'Nice!';
      const n = document.createElement('div'); n.className='toast'; n.textContent = msg;
      n.style.position='fixed'; n.style.bottom='22px'; n.style.left='22px'; n.style.padding='10px 14px';
      n.style.background='#fff'; n.style.borderRadius='10px'; n.style.boxShadow='0 10px 24px rgba(10,30,60,0.08)';
      document.body.appendChild(n);
      setTimeout(()=> n.remove(), 2200);
    });
  });

  // Accessibility: keyboard close modal
  document.addEventListener('keydown', (ev)=> {
    if(ev.key === 'Escape'){
      if(!introModal.classList.contains('hidden')){
        document.getElementById('close-intro').click();
      }
    }
  });

})();