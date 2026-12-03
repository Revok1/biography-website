// Nav scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  function closeMenu() { mobileMenu.classList.remove('open'); }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // stagger siblings
        const siblings = Array.from(e.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        const idx = siblings.indexOf(e.target);
        setTimeout(() => {
          e.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => observer.observe(r));


//   // -- MULTILANGUAGE LOGIC --
// function setLang(lang) {
//   // Skloni trenutne jezičke klase sa body-ja
//   document.body.classList.remove('lang-sr', 'lang-en', 'lang-de');
  
//   // Dodaj novu
//   if (lang !== 'sr') { // Ako je 'sr', ne treba nam klasa jer je to default
//     document.body.classList.add('lang-' + lang);
//   }

//   // Ažuriraj aktivno dugme
//   document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
//   document.getElementById('btn-' + lang).classList.add('active');

//   // Sačuvaj izbor u lokalnoj memoriji
//   localStorage.setItem('selectedLang', lang);
// }

// // Prilikom očitavanja stranice, proveri da li je korisnik već birao jezik
// document.addEventListener('DOMContentLoaded', () => {
//   const savedLang = localStorage.getItem('selectedLang') || 'sr';
//   setLang(savedLang);
// });

function setLang(lang) {
    // 1. Učini stranicu prozirnom (bledi)
    document.body.style.opacity = '0';
    // 2. Sačekaj da animacija izbeljivanja prođe (300ms) pre promene teksta
    setTimeout(() => {
        document.body.setAttribute('data-lang', lang);
            
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById('btn-' + lang).classList.add('active');
            
        // 3. Vrati stranici vidljivost (pojavljuje se sa novim jezikom)
        document.body.style.opacity = '1';
    }, 300); // 300 milisekundi mora da se poklapa sa vremenom u CSS-u
}
  // Gallery image replacement helper: user can replace placeholders
  // by swapping the .gallery-ph divs with <img> tags