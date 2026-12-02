const menuButton=document.querySelector('.menu-button');
const closeMenu=document.querySelector('.close-menu');
const mobileMenu=document.querySelector('.mobile-menu');
function setMenu(open){mobileMenu.classList.toggle('open',open);mobileMenu.setAttribute('aria-hidden',String(!open));menuButton?.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':''}menuButton?.addEventListener('click',()=>setMenu(true));closeMenu?.addEventListener('click',()=>setMenu(false));mobileMenu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));


const navLinks = document.querySelectorAll('.nav-link, .side-menu a[href^="#"]');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');

    navLinks.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === href);
    });
  });
});



