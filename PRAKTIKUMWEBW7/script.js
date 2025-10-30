document.addEventListener('DOMContentLoaded', () => {
  
  document.getElementById('year').textContent = new Date().getFullYear();

  
  const btnLight = document.getElementById('btn-light');
  btnLight.addEventListener('click', () => {
    document.body.classList.toggle('lit');
    const isLit = document.body.classList.contains('lit');
    
    btnLight.textContent = isLit ? 'Neon Activated' : 'Toggle Neon';
  });

  
  document.getElementById('btn-alert').addEventListener('click', () => {
    alert('Daft Punk: duo elektronik ikonik — eksplorasi suara, synth, dan robot persona.');
  });

  
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const nameInput = document.getElementById('name');
  const messageInput = document.getElementById('message');
  const btnReset = document.getElementById('btn-reset');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = ''; 
    const name = nameInput.value.trim();
    const msg = messageInput.value.trim();

    if (!name || !msg) {
      feedback.textContent = 'Hey, you cant just do nothing and press that button here.';
      nameInput.focus();
      return;
    }

    
    feedback.textContent = `These Robots appreciated it. Thank you, ${name}!.`;
    form.reset();
  });

  btnReset.addEventListener('click', () => {
    form.reset();
    feedback.textContent = '';
  });
});
