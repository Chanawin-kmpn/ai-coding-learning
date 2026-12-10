/* ============================================================
   SPCS Learning — Quiz + Recall components
   Usage:
     <script src="../assets/quiz.js" defer></script>

   1) Multiple choice — wrap questions in <div class="quiz" data-quiz>.
      Each .quiz-question holds .quiz-option elements; mark the right
      one with data-correct="true". Optional per-quiz score element:
      <div class="quiz-score"></div> inside the .quiz wrapper.

   2) Free recall — <div class="recall" data-answers="a|b|c">
        <label>Prompt</label><input><button>Check</button>
        <div class="recall-feedback"></div>
      </div>
      Answers are compared after normalising (lowercase, trim,
      backslashes → slashes, leading "./" or "src/routes/" removed).
      Optional data-explain="..." is shown after any answer.
   ============================================================ */

(function () {
  function initQuiz(quiz) {
    const questions = quiz.querySelectorAll('.quiz-question');
    const scoreEl = quiz.querySelector('.quiz-score');
    let answered = 0, correct = 0;

    questions.forEach(q => {
      const options = q.querySelectorAll('.quiz-option');
      const feedback = q.querySelector('.quiz-feedback');
      let done = false;
      options.forEach(opt => {
        opt.addEventListener('click', () => {
          if (done) return;
          done = true;
          answered++;
          const ok = opt.dataset.correct === 'true';
          opt.classList.add(ok ? 'correct' : 'wrong');
          if (ok) {
            correct++;
            feedback.textContent = q.dataset.explain ? 'Correct. ' + q.dataset.explain : 'Correct!';
            feedback.style.color = 'var(--success)';
          } else {
            options.forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
            feedback.textContent = q.dataset.explain
              ? 'Not quite. ' + q.dataset.explain
              : 'Not quite. The correct answer is highlighted.';
            feedback.style.color = 'var(--danger)';
          }
          if (scoreEl && answered === questions.length) {
            const pct = Math.round(correct / questions.length * 100);
            scoreEl.style.display = 'block';
            scoreEl.textContent = `You got ${correct} / ${questions.length} (${pct}%). ` +
              (pct === 100 ? 'Perfect.' : pct >= 60 ? 'Solid. Re-read the sections you missed.'
                : 'Worth a second pass. Ask your teacher which part is unclear.');
          }
        });
      });
    });
  }

  function normalise(s) {
    return s.trim().toLowerCase()
      .replace(/\\/g, '/')
      .replace(/^\.\//, '')
      .replace(/^(apps\/spcs-web\/)?src\/routes\//, '')
      .replace(/\s+/g, '');
  }

  function initRecall(box) {
    const input = box.querySelector('input');
    const btn = box.querySelector('button');
    const fb = box.querySelector('.recall-feedback');
    const answers = box.dataset.answers.split('|').map(normalise);
    let tries = 0;

    function check() {
      if (!input.value.trim()) return;
      tries++;
      const ok = answers.includes(normalise(input.value));
      box.classList.remove('is-right', 'is-wrong');
      box.classList.add(ok ? 'is-right' : 'is-wrong');
      const explain = box.dataset.explain ? ' ' + box.dataset.explain : '';
      if (ok) {
        fb.textContent = 'Correct.' + explain;
      } else if (tries < 2) {
        fb.textContent = 'Not yet. Try once more before you look.';
      } else {
        fb.textContent = 'Answer: ' + box.dataset.answers.split('|')[0] + '.' + explain;
      }
    }
    btn.addEventListener('click', check);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-quiz]').forEach(initQuiz);
    document.querySelectorAll('.recall').forEach(initRecall);
  });
})();
