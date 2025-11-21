// inscripcion.js
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('inscripcion-form');
  const result = document.getElementById('inscripcion-result');

  form.addEventListener('submit', function(e){
    e.preventDefault();

    const first = form.firstName.value.trim();
    const last = form.lastName.value.trim();
    const email = form.email.value.trim();
    const course = form.querySelector('input[name="course"]:checked');

    if (!first || !last || !email || !course){
      result.textContent = 'Por favor completa todos los campos antes de continuar.';
      result.style.color = '#fca5a5';
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)){
      result.textContent = 'Ingresa un email valido.';
      result.style.color = '#fca5a5';
      return;
    }

    const data = {
      firstName: first,
      lastName: last,
      email,
      course: course.value,
      timestamp: new Date().toISOString()
    };

    const stored = JSON.parse(localStorage.getItem('pf_inscripciones') || '[]');
    stored.push(data);
    localStorage.setItem('pf_inscripciones', JSON.stringify(stored));

    result.style.color = '#86efac';
    result.textContent = `Gracias ${first} ${last}. Te has inscrito en ${course.value}. (Confirmacion guardada localmente)`;

    form.reset();
  });
});