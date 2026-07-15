/* =========================================================
   Taiwo Ajayi — Prompt Engineering & Income Bundle
   Site script: terminal typing loop, accordion, scroll reveal
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initTerminal();
  initAccordion();
  initScrollReveal();
});

/* ---------- Hero terminal typing loop ---------- */
function initTerminal(){
  const typedEl = document.getElementById('typed');
  const responseEl = document.getElementById('response');
  if(!typedEl || !responseEl) return;

  const prompts = [
    { q: "Which book should I start with?", a: "Depends who's asking —" },
    { q: "I'm new to AI entirely.", a: "→ Prompt Engineering for Beginners" },
    { q: "I build software for a living.", a: "→ Prompt Engineering for Developers" },
    { q: "I live in spreadsheets and dashboards.", a: "→ Prompt Engineering for Data & Business Analytics" },
    { q: "I run a classroom or a school.", a: "→ Prompt Engineering for Teachers, Administrators & School Owners" },
    { q: "I want AI skills to pay off financially.", a: "→ How to Build Multiple Streams of Income" }
  ];

  let i = 0;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  async function typeText(el, text, speed){
    el.textContent = "";
    for(const ch of text){
      el.textContent += ch;
      await sleep(speed);
    }
  }

  async function eraseText(el, speed){
    let text = el.textContent;
    while(text.length){
      text = text.slice(0, -1);
      el.textContent = text;
      await sleep(speed);
    }
  }

  async function loop(){
    while(true){
      const item = prompts[i % prompts.length];
      await typeText(typedEl, item.q, 34);
      await sleep(500);
      responseEl.textContent = item.a;
      await sleep(1800);
      responseEl.textContent = "";
      await eraseText(typedEl, 16);
      await sleep(300);
      i++;
    }
  }
  loop();
}

/* ---------- "Inside each one" accordion ---------- */
function initAccordion(){
  const heads = document.querySelectorAll('.dive-head');
  if(!heads.length) return;

  heads.forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.dive-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.dive-item.open').forEach(el => el.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  // Open the first item by default
  const first = document.querySelector('.dive-item');
  if(first) first.classList.add('open');
}

/* ---------- Fade/slide-in reveal on scroll ---------- */
function initScrollReveal(){
  const revealEls = document.querySelectorAll('.reveal');
  if(!revealEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => io.observe(el));
}

/* ---------- Exports for unit testing (no effect in the browser) ---------- */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initTerminal, initAccordion, initScrollReveal };
}
