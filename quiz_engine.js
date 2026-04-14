import { questions } from './data.js';
import { renderResult } from './result_renderer.js';

let currentStep = 0;
let scores = {
    'E': 0, 'I': 0,
    'S': 0, 'N': 0,
    'T': 0, 'F': 0,
    'J': 0, 'P': 0
};

window.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    

    const tl = gsap.timeline();
    tl.to('#hero-ball', { opacity: 1, duration: 1.2, ease: "back.out(2)" })
      .to('#hero-title', { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .to('#hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .to('#hero-cta', { opacity: 1, duration: 0.8 }, "-=0.4")
      .to('#roadmap-container', { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.5");
});

document.getElementById('start-btn').addEventListener('click', () => {
    gsap.to(['#hero', 'footer'], { opacity: 0, y: -20, duration: 0.6, onComplete: () => {
        document.getElementById('hero').classList.add('hidden');
        const quiz = document.getElementById('quiz-container');
        quiz.classList.remove('hidden');
        gsap.fromTo(quiz, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 });
        loadQuestion();
    }});
});

function loadQuestion() {
    if (currentStep >= questions.length) {
        showResults();
        return;
    }

    const q = questions[currentStep];
    const progress = (currentStep / questions.length) * 100;
    
    gsap.to('#progress-fill', { width: `${progress}%`, duration: 0.8, ease: "power2.out" });
    gsap.to('#golf-ball-marker', { left: `${progress}%`, duration: 0.8, ease: "power2.out" });

    gsap.to('#question-box', { opacity: 0, y: -10, duration: 0.3, onComplete: () => {
        document.getElementById('q-category').textContent = q.dim;
        document.getElementById('q-text').textContent = q.q;
        document.getElementById('opt-a-text').textContent = q.a;
        document.getElementById('opt-b-text').textContent = q.b;
        
        gsap.to('#question-box', { opacity: 1, y: 0, duration: 0.5 });
    }});
}

const optionBtns = document.querySelectorAll('.option-btn');
optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.dataset.value;
        const q = questions[currentStep];
        const key = choice === 'A' ? q.valA : q.valB;
        scores[key]++;

        currentStep++;
        loadQuestion();
    });
});

function showResults() {
    const code = [
        scores.E >= scores.I ? 'E' : 'I',
        scores.S >= scores.N ? 'S' : 'N',
        scores.T >= scores.F ? 'T' : 'F',
        scores.J >= scores.P ? 'J' : 'P'
    ].join('');

    gsap.to('#quiz-container', { opacity: 0, duration: 0.6, onComplete: () => {
        document.getElementById('quiz-container').classList.add('hidden');
        renderResult(code);
    }});
}

document.getElementById('restart-btn').addEventListener('click', () => {
    location.reload();
});

document.getElementById('share-btn').addEventListener('click', async () => {
    const btn = document.getElementById('share-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> 生成中...';
    lucide.createIcons();

    try {
        const element = document.getElementById('capture-area');
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff'
        });
        
        const link = document.createElement('a');
        link.download = `GBTI-Result-${new Date().getTime()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (err) {
        console.error("Capture failed:", err);
        alert("保存失败，请尝试手动截图分享");
    } finally {
        btn.innerHTML = originalText;
        lucide.createIcons();
    }
});
