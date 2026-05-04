// ==========================================
// V4 ARCHITECTURE: SCRIPT.JS
// ==========================================

class PresentationRenderer {
    constructor(data) {
        this.data = data;
        this.container = document.getElementById('presentation');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.counter = document.getElementById('slide-counter');
        this.progressBar = document.getElementById('progress');
        this.currentSlide = 0;
        this.slideElements = [];

        this.init();
    }

    init() {
        this.renderAllSlides();
        
        this.prevBtn.addEventListener('click', () => this.navigate(-1));
        this.nextBtn.addEventListener('click', () => this.navigate(1));
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') this.navigate(1);
            if (e.key === 'ArrowLeft') this.navigate(-1);
        });

        this.update();
    }

    renderAllSlides() {
        this.data.forEach((slideData, index) => {
            const slideEl = document.createElement('section');
            slideEl.className = 'slide';
            
            const contentDiv = document.createElement('div');
            
            switch(slideData.type) {
                case 'title':
                    contentDiv.className = 'content center-content';
                    contentDiv.innerHTML = `
                        <div class="glow-orb"></div>
                        <h1 class="cinematic-title">${slideData.title}</h1>
                        <p class="subtitle fade-in-delay">${slideData.subtitle}</p>
                        <div class="scroll-indicator">
                            <p>Presiona la flecha derecha o espacio para comenzar</p>
                            <i class="fa-solid fa-arrow-right bounce"></i>
                        </div>
                    `;
                    break;
                case 'split':
                case 'split-reverse':
                    contentDiv.className = `content split-layout ${slideData.type === 'split-reverse' ? 'reverse' : ''}`;
                    
                    let textHtml = `
                        <h2>${slideData.title}</h2>
                        <p class="lead">${slideData.lead}</p>
                    `;
                    
                    if (slideData.bullets) {
                        textHtml += '<ul class="feature-list">';
                        slideData.bullets.forEach(b => {
                            textHtml += `<li><i class="fa-solid ${b.icon}"></i> ${b.text}</li>`;
                        });
                        textHtml += '</ul>';
                    }
                    
                    if (slideData.infoBox) {
                        textHtml += `
                            <div class="info-box">
                                <i class="fa-solid ${slideData.infoBox.icon}"></i>
                                <p>${slideData.infoBox.text}</p>
                            </div>
                        `;
                    }
                    
                    let visualHtml = '';
                    if (slideData.visual) {
                        if (slideData.visual.type === 'code-window') {
                            visualHtml = `
                                <div class="code-window">
                                    <div class="window-header">
                                        <span class="dot red"></span>
                                        <span class="dot yellow"></span>
                                        <span class="dot green"></span>
                                    </div>
                                    <div class="window-body">
                                        <pre><code class="typing-animation">${slideData.visual.code}</code></pre>
                                    </div>
                                </div>
                            `;
                        } else if (slideData.visual.type === 'recipe-card') {
                            visualHtml = `
                                <div class="recipe-card">
                                    <h3>${slideData.visual.title}</h3>
                                    <ol>
                                        ${slideData.visual.steps.map(s => `<li>${s}</li>`).join('')}
                                    </ol>
                                </div>
                            `;
                        } else if (slideData.visual.type === 'icon-display') {
                            visualHtml = `
                                <div class="icon-display" style="font-size: 8rem; color: #3b82f6; text-align: center; margin-top: 2rem;">
                                    <i class="fa-solid ${slideData.visual.icon}"></i>
                                </div>
                            `;
                        } else if (slideData.visual.type === 'truth-table') {
                            visualHtml = `
                                <div class="truth-table-container pop-in">
                                    <div class="logic-card and-card">
                                        <h3><i class="fa-solid fa-link"></i> AND (Y)</h3>
                                        <p style="margin-bottom: 0.5rem; color: var(--text-muted);">Todas deben ser True</p>
                                        <ul class="truth-list">
                                            <li>True and True = <span class="badge-true">True</span></li>
                                            <li>True and False = <span class="badge-false">False</span></li>
                                        </ul>
                                    </div>
                                    <div class="logic-card or-card">
                                        <h3><i class="fa-solid fa-code-branch"></i> OR (O)</h3>
                                        <p style="margin-bottom: 0.5rem; color: var(--text-muted);">Basta con una True</p>
                                        <ul class="truth-list">
                                            <li>False or False = <span class="badge-false">False</span></li>
                                            <li>True or False = <span class="badge-true">True</span></li>
                                        </ul>
                                    </div>
                                </div>
                            `;
                        } else if (slideData.visual.type === 'mental-challenges') {
                            visualHtml = `
                                <div class="mental-challenges-container">
                                    <div class="flip-card pop-in" style="--delay: 0.1s">
                                        <div class="flip-card-inner">
                                            <div class="flip-card-front">
                                                <span>not (5 > 2)</span>
                                            </div>
                                            <div class="flip-card-back badge-false">
                                                <span>False</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-card pop-in" style="--delay: 0.3s">
                                        <div class="flip-card-inner">
                                            <div class="flip-card-front">
                                                <span>not False</span>
                                            </div>
                                            <div class="flip-card-back badge-true">
                                                <span>True</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-card pop-in" style="--delay: 0.5s">
                                        <div class="flip-card-inner">
                                            <div class="flip-card-front">
                                                <span style="font-size: 1.2rem;">(10 == 10) and (not False)</span>
                                            </div>
                                            <div class="flip-card-back badge-true">
                                                <span>True</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }
                    }
                    
                    contentDiv.innerHTML = `
                        <div class="text-side slide-in-${slideData.type === 'split' ? 'left' : 'right'}">
                            ${textHtml}
                        </div>
                        <div class="visual-side slide-in-${slideData.type === 'split' ? 'right' : 'left'}">
                            ${visualHtml}
                        </div>
                    `;
                    break;
                case 'grid':
                    contentDiv.className = 'content center-content';
                    let gridHtml = `
                        <h2>${slideData.title}</h2>
                        <div class="grid-container">
                    `;
                    slideData.items.forEach((item, i) => {
                        gridHtml += `
                            <div class="grid-item pop-in" style="--delay: 0.${i * 2 + 1}s">
                                <i class="fa-solid ${item.icon}"></i>
                                <h3>${item.title}</h3>
                                <p>${item.text}</p>
                            </div>
                        `;
                    });
                    gridHtml += '</div>';
                    contentDiv.innerHTML = gridHtml;
                    break;
                case 'section-title':
                    contentDiv.className = 'content center-content';
                    contentDiv.innerHTML = `
                        <div class="glow-orb"></div>
                        <h2 class="section-title" style="font-size: 4rem; margin-bottom: 1rem; color: #f8fafc;">${slideData.title}</h2>
                        <h3 class="section-subtitle" style="font-size: 2rem; color: #94a3b8;">${slideData.subtitle}</h3>
                    `;
                    break;
                case 'quiz':
                    contentDiv.className = 'content center-content quiz-hook';
                    contentDiv.innerHTML = `<div id="quiz-app-container" style="width: 100%; max-width: 800px; display: flex; flex-direction: column; align-items: center;"></div>`;
                    break;
                case 'lab':
                    contentDiv.className = 'content center-content lab-hook';
                    contentDiv.innerHTML = `<div id="lab-app-container" style="width: 100%; display: flex; flex-direction: column; align-items: center;"></div>`;
                    break;
            }
            
            slideEl.appendChild(contentDiv);
            this.container.appendChild(slideEl);
            this.slideElements.push(slideEl);
        });
    }

    navigate(direction) {
        const newSlide = this.currentSlide + direction;
        if (newSlide >= 0 && newSlide < this.slideElements.length) {
            this.currentSlide = newSlide;
            this.update();
        }
    }

    update() {
        this.slideElements.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'next');
            if (index === this.currentSlide) slide.classList.add('active');
            else if (index < this.currentSlide) slide.classList.add('prev');
            else slide.classList.add('next');
        });

        this.counter.textContent = `${this.currentSlide + 1} / ${this.slideElements.length}`;
        const progressPercentage = (this.currentSlide / (this.slideElements.length - 1)) * 100;
        this.progressBar.style.width = `${progressPercentage}%`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // presentationData is loaded from content.js
    if (typeof presentationData !== 'undefined') {
        window.app = new PresentationRenderer(presentationData);
        
        // Initialize Quiz if bank is available
        if (typeof quizBankModule1 !== 'undefined') {
            window.quizApp = new QuizEngine('quiz-app-container', quizBankModule1);
        }

        // Initialize Lab if bank is available
        if (typeof labBankModule1 !== 'undefined') {
            window.labApp = new PythonLabEngine('lab-app-container', labBankModule1);
        }
    } else {
        console.error("Error: presentationData not found. Make sure content.js is loaded.");
    }
});

class QuizEngine {
    constructor(containerId, bank) {
        this.container = document.getElementById(containerId);
        this.fullBank = bank;
        this.questions = [];
        this.currentIndex = 0;
        this.alias = '';
        this.course = '';
        this.startTime = null;
        this.hits = 0;
        this.errors = 0;

        if (this.container) {
            this.renderRegistration();
        }
    }

    shuffleArray(array) {
        let arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    renderRegistration() {
        this.container.innerHTML = `
            <div class="glow-orb" style="width: 400px; height: 400px; z-index: -1;"></div>
            <h2 class="cinematic-title" style="font-size: 3rem; margin-bottom: 0.5rem;">Quiz del Módulo 1</h2>
            <p class="lead" style="margin-bottom: 2rem;">Ingresa tus datos para comenzar la evaluación.</p>
            <form id="quiz-reg-form" class="registration-form">
                <input type="text" id="quiz-alias" placeholder="Tu Alias / Nombre" required style="background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 8px; color: white; font-size: 1.2rem;">
                <select id="quiz-course" required style="background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 8px; color: white; font-size: 1.2rem;">
                    <option value="" disabled selected>Selecciona tu curso</option>
                    <option value="CPEM 69 4A">CPEM 69 4A</option>
                    <option value="CPEM 69 4B">CPEM 69 4B</option>
                    <option value="CPEM 69 4C">CPEM 69 4C</option>
                    <option value="CPEM 29 4A">CPEM 29 4A</option>
                </select>
                <button type="submit" class="run-btn" style="margin-top: 1rem; width: 100%; justify-content: center;">
                    <i class="fa-solid fa-play"></i> Iniciar Quiz
                </button>
            </form>
        `;

        document.getElementById('quiz-reg-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.alias = document.getElementById('quiz-alias').value.trim();
            this.course = document.getElementById('quiz-course').value;
            if (this.alias && this.course) {
                this.startQuiz();
            }
        });
    }

    startQuiz() {
        // Select 10 random questions
        this.questions = this.shuffleArray(this.fullBank).slice(0, 10);
        this.currentIndex = 0;
        this.hits = 0;
        this.errors = 0;
        this.startTime = Date.now();
        this.renderQuestion();
    }

    renderQuestion() {
        if (this.currentIndex >= this.questions.length) {
            this.renderRanking();
            return;
        }

        const q = this.questions[this.currentIndex];
        const options = this.shuffleArray(q.options);
        const progress = ((this.currentIndex) / this.questions.length) * 100;

        this.container.innerHTML = `
            <div class="quiz-header">
                <span><i class="fa-solid fa-user"></i> ${this.alias} | ${this.course}</span>
                <span>Pregunta ${this.currentIndex + 1} de ${this.questions.length}</span>
            </div>
            <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; margin: 1rem 0 2rem 0; overflow: hidden;">
                <div style="width: ${progress}%; height: 100%; background: linear-gradient(90deg, var(--accent-1), var(--accent-2)); transition: width 0.3s;"></div>
            </div>
            
            <h3 style="font-size: 2rem; margin-bottom: 2rem; text-align: center; min-height: 80px;" id="quiz-question-text" class="pop-in">
                ${q.text}
            </h3>

            <div class="quiz-options-grid" id="quiz-options">
                ${options.map((opt, i) => `
                    <button class="quiz-option-btn pop-in" style="--delay: 0.${i*2}s" data-answer="${opt.replace(/"/g, '&quot;')}">
                        ${opt}
                    </button>
                `).join('')}
            </div>

            <div id="quiz-feedback-area" class="quiz-feedback hidden"></div>
        `;

        // Attach events
        const btns = this.container.querySelectorAll('.quiz-option-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleAnswer(e.target.closest('.quiz-option-btn'), q.correctAnswer));
        });
    }

    handleAnswer(btn, correct) {
        // Disable all buttons
        const allBtns = this.container.querySelectorAll('.quiz-option-btn');
        allBtns.forEach(b => b.disabled = true);

        const selected = btn.dataset.answer;
        const isCorrect = selected === correct;

        if (isCorrect) {
            this.hits++;
            btn.classList.add('btn-correct');
            this.showFeedback(true);
        } else {
            this.errors++;
            btn.classList.add('btn-wrong');
            // Highlight correct one
            allBtns.forEach(b => {
                if (b.dataset.answer === correct) b.classList.add('btn-correct');
            });
            this.showFeedback(false);
        }

        setTimeout(() => {
            this.currentIndex++;
            this.renderQuestion();
        }, 2000);
    }

    showFeedback(isCorrect) {
        const fb = document.getElementById('quiz-feedback-area');
        fb.className = `quiz-feedback ${isCorrect ? 'correct-fb' : 'wrong-fb'}`;
        fb.innerHTML = isCorrect ? 
            `<i class="fa-solid fa-circle-check feedback-icon"></i> ¡Correcto! Excelente.` : 
            `<i class="fa-solid fa-circle-xmark feedback-icon"></i> Incorrecto. Sigamos aprendiendo.`;
    }

    renderRanking() {
        const timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
        const finalScore = Math.max(0, (this.hits * 100) - (this.errors * 20) - Math.floor(timeElapsed / 2));

        const currentUserRecord = {
            alias: this.alias,
            course: this.course,
            hits: this.hits,
            errors: this.errors,
            time: timeElapsed,
            score: finalScore,
            date: new Date().toISOString()
        };

        let ranking = JSON.parse(localStorage.getItem('quiz_ranking_v4') || '[]');
        ranking.push(currentUserRecord);
        ranking.sort((a, b) => b.score - a.score);
        
        // Keep top 50
        ranking = ranking.slice(0, 50);
        localStorage.setItem('quiz_ranking_v4', JSON.stringify(ranking));

        let rowsHtml = ranking.map((r, i) => {
            const isMe = r.alias === this.alias && r.date === currentUserRecord.date;
            return `
                <tr class="${isMe ? 'champion' : ''}">
                    <td>#${i + 1}</td>
                    <td>${r.alias}</td>
                    <td>${r.course}</td>
                    <td>${r.hits}</td>
                    <td>${r.errors}</td>
                    <td>${r.time}s</td>
                    <td style="font-weight: bold; color: ${isMe ? 'var(--accent-3)' : 'inherit'}">${r.score}</td>
                </tr>
            `;
        }).join('');

        this.container.innerHTML = `
            <div class="glow-orb" style="width: 500px; height: 500px; z-index: -1;"></div>
            <h2 class="cinematic-title" style="font-size: 3.5rem; margin-bottom: 0.5rem; color: var(--accent-1)">¡Quiz Completado!</h2>
            <p class="lead" style="margin-bottom: 2rem;">Puntaje Final: <span style="font-size: 2rem; font-weight: bold; color: white;">${finalScore}</span></p>
            
            <div class="ranking-table-container pop-in">
                <table class="ranking-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Alias</th>
                            <th>Curso</th>
                            <th><i class="fa-solid fa-check" style="color:var(--accent-3)"></i></th>
                            <th><i class="fa-solid fa-xmark" style="color:#ef4444"></i></th>
                            <th>Tiempo</th>
                            <th>Puntaje</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
            <button class="run-btn" style="margin-top: 2rem;" onclick="window.quizApp.renderRegistration()">
                <i class="fa-solid fa-rotate-right"></i> Reintentar
            </button>
        `;
    }
}

class PythonLabEngine {
    constructor(containerId, bank) {
        this.container = document.getElementById(containerId);
        this.bank = bank;
        this.currentIndex = 0;
        this.pyodideReady = false;
        this.pyodide = null;
        
        if (this.container) {
            this.renderLoading();
            this.initPyodide();
        }
    }

    async initPyodide() {
        try {
            this.pyodide = await loadPyodide();
            
            // Set up stdout redirection
            this.pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
            `);
            this.pyodideReady = true;
            this.renderChallenge();
        } catch (e) {
            this.container.innerHTML = `<h3 style="color:red">Error cargando Python: ${e.message}</h3>`;
        }
    }

    renderLoading() {
        this.container.innerHTML = `
            <div class="glow-orb" style="width: 400px; height: 400px; z-index: -1;"></div>
            <div class="content center-content" style="padding: 4rem;">
                <i class="fa-brands fa-python fa-spin" style="font-size: 5rem; color: var(--accent-3); margin-bottom: 2rem;"></i>
                <h2 class="cinematic-title" style="font-size: 3rem;">Iniciando Motor Python...</h2>
                <p class="lead">Preparando el entorno de laboratorio interactivo</p>
            </div>
        `;
    }

    renderChallenge() {
        const c = this.bank[this.currentIndex];
        const progress = ((this.currentIndex + 1) / this.bank.length) * 100;

        this.container.innerHTML = `
            <div class="lab-wrapper pop-in" style="width: 100%; max-width: 1000px; display: flex; flex-direction: column; gap: 1rem;">
                <!-- Header / Nav -->
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="font-size: 1.5rem; color: var(--accent-1); margin-bottom: 0;"><i class="fa-solid fa-flask"></i> Desafío ${c.id}: ${c.title}</h3>
                    <div style="display: flex; gap: 1rem; align-items: center;">
                        <button id="lab-prev" class="control-btn" ${this.currentIndex === 0 ? 'disabled style="opacity:0.3"' : ''}><i class="fa-solid fa-chevron-left"></i></button>
                        <span style="font-weight:bold; font-size: 1.2rem;">${this.currentIndex + 1} / ${this.bank.length}</span>
                        <button id="lab-next" class="control-btn" ${this.currentIndex === this.bank.length - 1 ? 'disabled style="opacity:0.3"' : ''}><i class="fa-solid fa-chevron-right"></i></button>
                    </div>
                </div>
                
                <div style="width: 100%; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; overflow: hidden; margin-bottom: 0.5rem;">
                    <div style="width: ${progress}%; height: 100%; background: var(--accent-3); transition: width 0.3s;"></div>
                </div>

                <!-- Instruction -->
                <div class="info-box" style="padding: 1.2rem; margin-top: 0; align-items: center;">
                    <i class="fa-solid fa-circle-info" style="font-size: 1.8rem; color: var(--accent-1);"></i>
                    <p style="font-size: 1.1rem; margin: 0; line-height: 1.4;">${c.instruction}</p>
                </div>

                <!-- Editor and Console Row -->
                <div class="lab-container" style="height: 380px; margin-top: 0; gap: 1rem;">
                    <!-- Editor -->
                    <div class="lab-main" style="flex: 1;">
                        <div class="lab-editor-header"><i class="fa-solid fa-code"></i> editor.py</div>
                        <textarea id="lab-code" class="lab-editor" spellcheck="false" style="flex-grow: 1;">${c.starterCode}</textarea>
                        
                        <div style="display: flex; gap: 1rem; padding: 1rem; background: #1e1e1e; border: 1px solid rgba(255,255,255,0.1); border-top: none; border-radius: 0 0 12px 12px;">
                            <button id="lab-run" class="run-btn" style="flex: 1; margin: 0; background: #4b5563; font-size: 1rem; padding: 0.8rem;"><i class="fa-solid fa-play"></i> Ejecutar</button>
                            <button id="lab-verify" class="run-btn" style="flex: 1; margin: 0; background: var(--accent-3); font-size: 1rem; padding: 0.8rem;"><i class="fa-solid fa-check-double"></i> Verificar Desafío</button>
                        </div>
                    </div>

                    <!-- Console -->
                    <div class="lab-sidebar" style="flex: 1; justify-content: flex-start; padding: 0;">
                        <div class="lab-editor-header" style="background: #000; border-radius: 12px 12px 0 0;"><i class="fa-solid fa-terminal"></i> Consola</div>
                        <div id="lab-console-out" class="lab-console" style="border-radius: 0 0 12px 12px; margin-top: 0; height: 100%; border: 1px solid rgba(255,255,255,0.1); border-top: none; white-space: pre-wrap;"></div>
                    </div>
                </div>

                <!-- Feedback Banner -->
                <div id="lab-feedback" class="quiz-feedback hidden" style="margin-top: 0; padding: 1rem;"></div>
            </div>
        `;

        // Event Listeners
        if(this.currentIndex > 0) {
            document.getElementById('lab-prev').addEventListener('click', () => {
                this.currentIndex--;
                this.renderChallenge();
            });
        }
        if(this.currentIndex < this.bank.length - 1) {
            document.getElementById('lab-next').addEventListener('click', () => {
                this.currentIndex++;
                this.renderChallenge();
            });
        }

        document.getElementById('lab-run').addEventListener('click', () => this.runCode(false));
        document.getElementById('lab-verify').addEventListener('click', () => this.runCode(true));
    }

    async runCode(isVerify) {
        const code = document.getElementById('lab-code').value;
        const consoleOut = document.getElementById('lab-console-out');
        const feedback = document.getElementById('lab-feedback');
        
        feedback.className = 'quiz-feedback hidden';
        consoleOut.innerHTML = '';
        
        if (!this.pyodideReady) return;

        try {
            // Reset stdout
            this.pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
            `);

            // Run code
            await this.pyodide.runPythonAsync(code);

            // Get stdout
            const stdout = this.pyodide.runPython("sys.stdout.getvalue()");
            consoleOut.innerHTML = stdout;

            if (isVerify) {
                const c = this.bank[this.currentIndex];
                // Clean outputs for comparison
                const expected = c.expectedOutput.trim();
                const actual = stdout.trim();
                
                if (actual === expected) {
                    feedback.className = 'quiz-feedback correct-fb';
                    feedback.innerHTML = `<i class="fa-solid fa-circle-check feedback-icon"></i> ${c.successMsg}`;
                } else {
                    feedback.className = 'quiz-feedback wrong-fb';
                    feedback.innerHTML = `<i class="fa-solid fa-circle-xmark feedback-icon"></i> ${c.errorMsg}`;
                }
            }
        } catch (err) {
            // Display error clearly
            consoleOut.innerHTML = `<span style="color: #ef4444;">${err.message}</span>`;
            if (isVerify) {
                feedback.className = 'quiz-feedback wrong-fb';
                feedback.innerHTML = `<i class="fa-solid fa-circle-xmark feedback-icon"></i> Hay un error en tu código. Revisa la consola.`;
            }
        }
    }
}
