var questions = [
      { text: "When a new enquiry comes in, what usually happens?", options: [
        { text: "I respond eventually, but reaching out to potential students feels awkward, it's not something I enjoy.", type: "RC" },
        { text: "I get to it, but it gets buried under everything else, I'm always playing catch-up.", type: "FF" },
        { text: "I have a process for it, but if things are busy it can slip, I know my follow-up isn't as tight as it could be.", type: "AT" }
      ]},
      { text: "How do you handle scheduling, rescheduling and student reminders?", options: [
        { text: "It's the kind of task I put off, I find the back-and-forth genuinely exhausting.", type: "RC" },
        { text: "Manually, mostly in my head, it takes up way more time than it should but I can't seem to get off the hamster wheel.", type: "FF" },
        { text: "I've got a system, it works well most of the time, but it wobbles when I'm scaling up or trying something new.", type: "AT" }
      ]},
      { text: "When it comes to invoicing and chasing payments, how does it usually go?", options: [
        { text: "I put it off more than I should, chasing money feels uncomfortable, even when I know it's mine.", type: "RC" },
        { text: "I do it, but it always feels like one of ten things I'm juggling, I'm never fully on top of it.", type: "FF" },
        { text: "Pretty well day-to-day, but when I launch something new or take on more students, it starts to slip.", type: "AT" }
      ]},
      { text: "How would you describe your admin setup overall?", weight: 2, options: [
        { text: "Improvised, I do what I have to, but it's not something I've ever enjoyed or wanted to think about.", type: "RC" },
        { text: "Held together by the fact that I never fully switch off, if I did, things would start falling through the cracks.", type: "FF" },
        { text: "Solid for what I do now, but every time I try to grow, I can feel it starting to strain.", type: "AT" }
      ]},
      { text: "How consistently do you show up online to attract new students?", options: [
        { text: "Not as much as I should, putting myself out there doesn't come naturally and I tend to talk myself out of it.", type: "RC" },
        { text: "In bursts, I go hard when I have a moment, then disappear for weeks because everything else takes over.", type: "FF" },
        { text: "Reasonably well when things are stable, but it's always the first thing that drops when I'm trying to grow or launch something.", type: "AT" }
      ]},
      { text: "Where do most of your new students come from?", options: [
        { text: "Referrals, I find the idea of actively promoting myself a bit uncomfortable if I'm honest.", type: "RC" },
        { text: "Word of mouth, I'd love to do more marketing but I genuinely don't have the bandwidth.", type: "FF" },
        { text: "Referrals mostly, my reputation does the work, but I know that won't be enough once I start scaling.", type: "AT" }
      ]},
      { text: "How much time do you spend working on your business rather than in it?", weight: 2, options: [
        { text: "Rarely, the business side of things is the part I find hardest to make myself do.", type: "RC" },
        { text: "Barely any, by the time I've dealt with everything urgent there's nothing left for big-picture thinking.", type: "FF" },
        { text: "Some, I do think about strategy, but I hit a wall when I try to execute growth plans on my own.", type: "AT" }
      ]},
      { text: "If you wanted to add a new income stream or take on more students, how ready would you be?", options: [
        { text: "I wouldn't know where to start, the business side of growth is the part that stops me in my tracks.", type: "RC" },
        { text: "Not at all ready, I'm already at capacity and adding anything new feels like it would break me.", type: "FF" },
        { text: "I've tried, and every time I do, my current setup starts to buckle under the extra weight.", type: "AT" }
      ]},
      { text: "How do you handle student messages outside of lesson hours?", options: [
        { text: "I tend to respond whenever, saying no to students doesn't sit right with me, even when I know I should.", type: "RC" },
        { text: "I'm basically always available, switching off feels impossible, and when I do I feel guilty about it.", type: "FF" },
        { text: "I have boundaries and they mostly hold, but when I'm in a growth phase they're the first thing to go.", type: "AT" }
      ]},
      { text: "How do you feel at the end of a typical working week?", weight: 2, options: [
        { text: "Drained by the non-teaching tasks, the admin side takes it out of me in a way that teaching never does.", type: "RC" },
        { text: "Exhausted, like the week happened to me rather than the other way around.", type: "FF" },
        { text: "Good about what I've delivered, but aware that the growth stuff I wanted to do didn't happen again.", type: "AT" }
      ]},
      { text: "When you think about growing your teaching business, what comes up first?", weight: 2, options: [
        { text: "A knot in my stomach, the business side of growth is the part that feels most foreign to me.", type: "RC" },
        { text: "Genuine overwhelm, I want it badly but I can't see where the space would come from.", type: "FF" },
        { text: "Real excitement, I have the ideas and the students, I just can't seem to make it happen without everything else suffering.", type: "AT" }
      ]}
    ];

    var results = {
      RC: {
        title: "The Reluctant CEO",
        subtitle: "\u201cI didn\u2019t sign up for this\u201d",
        bullets: ["Admin feels like a chore you dread", "You\u2019d rather do anything than chase an invoice", "Teaching energises you, the rest drains you"],
        curiosity: "There\u2019s a reason the business side feels so heavy, and it\u2019s not that you\u2019re doing it wrong. Your full guide explains exactly what\u2019s driving it and three things you can start doing this week to change it."
      },
      FF: {
        title: "The Firefighter",
        subtitle: "\u201cIf I stop, everything falls apart\u201d",
        bullets: ["You\u2019re always on, always catching up", "Switching off feels impossible, and guilty", "You\u2019ve wondered more than once if it\u2019s worth it"],
        curiosity: "The problem isn\u2019t your workload, it\u2019s the way your business is structured around you. Your full guide breaks down exactly what\u2019s keeping you stuck and three practical shifts that create breathing room fast."
      },
      AT: {
        title: "The Almost-There",
        subtitle: "\u201cEverything works, until I try to grow\u201d",
        bullets: ["Your systems work when things are stable", "Growth keeps breaking what you\u2019ve built", "You\u2019re the only pair of hands in your business"],
        curiosity: "You\u2019re closer than you think, but one thing keeps pulling you back every time you try to scale. Your full guide identifies exactly what that is and three steps to build a setup that grows with you."
      }
    };

(() => {
  const screens = document.querySelectorAll('.screen');
  const progress = document.getElementById('progressWrap');
  const options = document.getElementById('optionsContainer');
  const next = document.getElementById('nextBtn');
  const back = document.getElementById('backBtn');
  const form = document.getElementById('guide-form');
  const formBody = document.querySelector('.row-form');
  const success = document.querySelector('.row-success');
  let index = 0;
  let answers = [];
  let optionOrder = [];

  function showScreen(id) {
    screens.forEach((screen) => {
      const active = screen.id === id;
      screen.classList.toggle('active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startQuiz() {
    index = 0;
    answers = [];
    optionOrder = questions.map((question) => {
      const shuffled = [...question.options];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
    form.reset();
    formBody.style.display = '';
    success.style.display = 'none';
    progress.style.display = 'block';
    showScreen('screen-quiz');
    renderQuestion();
  }

  function renderQuestion() {
    const label = `Question ${index + 1} of ${questions.length}`;
    const percent = Math.round(index / questions.length * 100);
    document.getElementById('qNumber').textContent = label;
    document.getElementById('qText').textContent = questions[index].text;
    document.getElementById('progressLabel').textContent = label;
    document.getElementById('progressPct').textContent = `${percent}%`;
    document.getElementById('progressFill').style.width = `${percent}%`;
    options.replaceChildren();

    optionOrder[index].forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option-btn';
      button.dataset.type = option.type;
      button.textContent = option.text;
      button.classList.toggle('selected', answers[index] === option.type);
      button.setAttribute('aria-pressed', String(answers[index] === option.type));
      button.addEventListener('click', () => {
        answers[index] = option.type;
        options.querySelectorAll('button').forEach((item) => {
          const selected = item === button;
          item.classList.toggle('selected', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        next.disabled = false;
      });
      options.append(button);
    });

    next.disabled = !answers[index];
    next.textContent = index === questions.length - 1 ? 'See my result →' : 'Next →';
    back.style.display = index ? 'inline-block' : 'none';
    document.getElementById('qText').focus({ preventScroll: true });
  }

  function showResult() {
    const scores = { RC: 0, FF: 0, AT: 0 };
    answers.forEach((answer, questionIndex) => {
      scores[answer] += questions[questionIndex].weight || 1;
    });
    const winner = Object.keys(scores).reduce((best, type) => scores[type] > scores[best] ? type : best, 'RC');
    const result = results[winner];
    document.getElementById('resultTitle').textContent = result.title;
    document.getElementById('resultSubtitle').textContent = result.subtitle;
    document.getElementById('resultCuriosity').textContent = result.curiosity;
    const list = document.createElement('ul');
    list.style.cssText = 'list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.6rem;';
    result.bullets.forEach((text) => {
      const item = document.createElement('li');
      item.style.cssText = 'display:flex;align-items:flex-start;gap:0.6rem;font-size:0.93rem;line-height:1.55;color:var(--text);';
      const dot = document.createElement('span');
      dot.setAttribute('aria-hidden', 'true');
      dot.style.cssText = 'flex-shrink:0;width:6px;height:6px;border-radius:50%;background:var(--terracotta);margin-top:7px;display:inline-block;';
      const label = document.createElement('span');
      label.textContent = text;
      item.append(dot, label);
      list.append(item);
    });
    document.getElementById('resultTeaser').replaceChildren(list);
    progress.style.display = 'none';
    showScreen('screen-result');
    document.getElementById('resultTitle').focus({ preventScroll: true });
  }

  document.getElementById('startBtn').addEventListener('click', startQuiz);
  next.addEventListener('click', () => {
    if (!answers[index]) return;
    if (index === questions.length - 1) showResult();
    else {
      index++;
      showScreen('screen-quiz');
      renderQuestion();
    }
  });
  back.addEventListener('click', () => {
    if (index > 0) {
      index--;
      showScreen('screen-quiz');
      renderQuestion();
    }
  });
  document.getElementById('retakeBtn').addEventListener('click', () => {
    progress.style.display = 'none';
    showScreen('screen-intro');
    document.getElementById('startBtn').focus({ preventScroll: true });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    formBody.style.display = 'none';
    success.style.display = 'block';
    success.focus();
  });
})();
