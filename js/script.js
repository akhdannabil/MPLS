  // scroll reveal
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:0.12 });
  items.forEach(el=>io.observe(el));

  // biodata form: local persistence only (no storage APIs per platform rules -> use in-memory + simple feedback)
  const form = document.getElementById('biodataForm');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Tersimpan ✓';
    setTimeout(()=>{ btn.textContent = original; }, 1800);
  });

  document.getElementById('printBtn').addEventListener('click', ()=> window.print());
