// examen.js
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('examen-form');
  const result = document.getElementById('examen-result');

  const answers = {
    q1: 'Python',
    q2: 'Verdadero',
    q3_keywords: ['hypertext', 'markup', 'html', 'lenguaje'],
    q4: 'Central Processing Unit',
    q5: 'Verdadero'
  };

  function scoreShortAnswer(text){
    const normalized = (text || '').toLowerCase();
    return answers.q3_keywords.some(k => normalized.includes(k));
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();

    let score = 0;
    const total = 5;
    const f = new FormData(form);

    if (f.get('q1') === answers.q1) score++;
    if (f.get('q2') === answers.q2) score++;
    if (scoreShortAnswer(f.get('q3'))) score++;
    if (f.get('q4') === answers.q4) score++;
    if (f.get('q5') === answers.q5) score++;

    const pct = Math.round((score / total) * 100);
    result.style.color = pct >= 60 ? '#86efac' : '#ffd166';
    result.innerHTML = `<strong>Resultado:</strong> ${score} / ${total} (${pct}%) - ${pct >= 60 ? 'Aprobado' : 'No aprobado'}`;
  });
});