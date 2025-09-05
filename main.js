// Gestion du changement de fond du header après défilement
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 80) {
    header.style.background = 'rgba(62, 39, 35, 0.95)';
  } else {
    header.style.background = 'rgba(62, 39, 35, 0.8)';
  }
});

// Mise en surbrillance du lien de navigation en fonction de la section visible
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav a');

  function activateLink() {
    let index = sections.length;
    while (--index >= 0) {
      const section = sections[index];
      if (window.scrollY + 80 >= section.offsetTop) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(
          `.site-nav a[href="#${section.id}"]`
        );
        if (active) active.classList.add('active');
        break;
      }
    }
  }
  activateLink();
  window.addEventListener('scroll', activateLink);
});