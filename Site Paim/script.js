/* ============================================================
   REPRESENTANTE PAIM — script.js
   Interações, animações e funcionalidades
   ============================================================ */

'use strict';

/* ============================================================
   0-A. GALERIA DE FOTOS — carrega imagens da pasta fotos/
   ============================================================
   COMO ADICIONAR FOTOS:
   1. Coloque as imagens na pasta "fotos/" dentro de "Site Paim"
   2. Adicione o nome do arquivo na lista FOTOS_GALERIA abaixo
   3. Salve o arquivo e atualize o site (F5)
   ============================================================ */

const FOTOS_GALERIA = [
  'WhatsApp Image 2026-03-28 at 22.58.02.jpeg', // esquerda
  'Insta.png',                                   // meio
  'WhatsApp Image 2026-03-28 at 22.59.03.jpeg', // direita
];

const galeriaGrid     = document.getElementById('galeriaGrid');
const galeriaVazio    = document.getElementById('galeriaVazio');
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

let fotoAtual = 0;
let fotosCarregadas = [];

function renderizarGaleria() {
  if (!galeriaGrid) return;
  if (FOTOS_GALERIA.length === 0) {
    if (galeriaVazio) galeriaVazio.style.display = 'flex';
    return;
  }
  if (galeriaVazio) galeriaVazio.style.display = 'none';
  fotosCarregadas = FOTOS_GALERIA;

  FOTOS_GALERIA.forEach((arquivo, index) => {
    const div = document.createElement('div');
    div.className = 'galeria-foto';
    div.setAttribute('tabindex', '0');
    div.setAttribute('role', 'button');
    div.setAttribute('aria-label', 'Ver foto ampliada');
    div.innerHTML = `
      <img src="fotos/${arquivo}" alt="Produto ${index + 1}" loading="lazy" />
      <div class="galeria-foto-overlay">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
      </div>`;
    div.addEventListener('click', () => abrirLightbox(index));
    div.addEventListener('keydown', (e) => { if (e.key === 'Enter') abrirLightbox(index); });
    galeriaGrid.insertBefore(div, galeriaVazio);
  });
}

function abrirLightbox(index) {
  fotoAtual = index;
  lightboxImg.src = `fotos/${fotosCarregadas[index]}`;
  lightboxImg.style.opacity = '1';
  atualizarCounter();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function fecharLightboxFotos() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function irParaFoto(delta) {
  fotoAtual = (fotoAtual + delta + fotosCarregadas.length) % fotosCarregadas.length;
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = `fotos/${fotosCarregadas[fotoAtual]}`;
    lightboxImg.style.opacity = '1';
    atualizarCounter();
  }, 160);
}

function atualizarCounter() {
  if (lightboxCounter) lightboxCounter.textContent = `${fotoAtual + 1} / ${fotosCarregadas.length}`;
}

if (lightboxClose) lightboxClose.addEventListener('click', fecharLightboxFotos);
if (lightboxPrev)  lightboxPrev.addEventListener('click', () => irParaFoto(-1));
if (lightboxNext)  lightboxNext.addEventListener('click', () => irParaFoto(1));
if (lightbox)      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) fecharLightboxFotos(); });

document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     fecharLightboxFotos();
  if (e.key === 'ArrowLeft')  irParaFoto(-1);
  if (e.key === 'ArrowRight') irParaFoto(1);
});

renderizarGaleria();

/* ============================================================
   0. MODAL CATÁLOGOS
   ============================================================ */

const modalCatalogos = document.getElementById('modalCatalogos');
const btnAbrirCatalogos = document.getElementById('btnAbrirCatalogos');
const cardCatalogos = document.getElementById('abrirCatalogos');
const fecharCatalogos = document.getElementById('fecharCatalogos');

function abrirModal() {
  modalCatalogos.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function fecharModal() {
  modalCatalogos.classList.remove('open');
  document.body.style.overflow = '';
}

if (btnAbrirCatalogos) btnAbrirCatalogos.addEventListener('click', (e) => { e.stopPropagation(); abrirModal(); });
if (cardCatalogos) cardCatalogos.addEventListener('click', abrirModal);
if (fecharCatalogos) fecharCatalogos.addEventListener('click', fecharModal);

// Fechar clicando fora do container
if (modalCatalogos) {
  modalCatalogos.addEventListener('click', (e) => {
    if (e.target === modalCatalogos) fecharModal();
  });
}

// Fechar com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalCatalogos.classList.contains('open')) fecharModal();
});

/* ============================================================
   1. NAVBAR — scroll behavior + ativo + mobile toggle
   ============================================================ */

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Adicionar classe "scrolled" quando rolar
function handleNavbarScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // checar ao carregar

// Mobile toggle
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);

  // Animação das barras do hamburger
  const spans = navToggle.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(9px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-9px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Fechar menu ao clicar em link
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

/* ============================================================
   2. ACTIVE NAV LINK — baseado na seção visível
   ============================================================ */

const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveNavLink, { passive: true });

/* ============================================================
   3. SCROLL REVEAL — IntersectionObserver
   ============================================================ */

const revealElements = document.querySelectorAll('.reveal, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay para elementos múltiplos na mesma linha
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal, .reveal-right'));
      const siblingIndex = siblings.indexOf(entry.target);
      const delay = siblingIndex * 80;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   4. SMOOTH ANCHOR SCROLL
   ============================================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  });
});

/* ============================================================
   5. FORMULÁRIO DE CONTATO — direciona para WhatsApp
   ============================================================ */

const contatoForm = document.getElementById('contatoForm');

if (contatoForm) {
  contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const segmento = document.getElementById('segmento').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação simples
    if (!nome || !whatsapp || !segmento || !mensagem) {
      showFormError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Montar mensagem para WhatsApp
    let waMessage = `Olá! Meu nome é *${nome}*.`;

    if (empresa) {
      waMessage += `\nEmpresa: *${empresa}*`;
    }

    waMessage += `\nSegmento: *${segmento}*`;
    waMessage += `\nMeu WhatsApp: *${whatsapp}*`;
    waMessage += `\n\n${mensagem}`;

    const waNumber = '5551991798036';
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

    // Feedback visual
    const btn = contatoForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 0.8s linear infinite">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
        <path d="M12 2a10 10 0 0110 10" />
      </svg>
      Abrindo WhatsApp...
    `;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      btn.disabled = false;
      btn.innerHTML = originalText;
      contatoForm.reset();
      showFormSuccess();
    }, 800);
  });
}

function showFormError(msg) {
  removeFormFeedback();
  const div = document.createElement('div');
  div.className = 'form-feedback form-error';
  div.style.cssText = `
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 14px;
    color: #fca5a5;
    margin-top: -8px;
  `;
  div.textContent = msg;
  contatoForm.insertBefore(div, contatoForm.querySelector('button[type="submit"]'));
  setTimeout(() => div.remove(), 4000);
}

function showFormSuccess() {
  removeFormFeedback();
  const div = document.createElement('div');
  div.className = 'form-feedback form-success';
  div.style.cssText = `
    background: rgba(34, 197, 94, 0.1);
    border: 1px solid rgba(34, 197, 94, 0.3);
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 14px;
    color: #86efac;
    margin-top: -8px;
  `;
  div.textContent = '✓ Mensagem enviada! Continue a conversa pelo WhatsApp.';
  contatoForm.insertBefore(div, contatoForm.querySelector('button[type="submit"]'));
  setTimeout(() => div.remove(), 6000);
}

function removeFormFeedback() {
  const existing = contatoForm.querySelector('.form-feedback');
  if (existing) existing.remove();
}

/* ============================================================
   6. ANIMAÇÃO DO BADGE NO HERO (pulsing dot já no CSS)
   ============================================================ */

// Adiciona estilo de spin ao head (para o loading do form)
const spinStyle = document.createElement('style');
spinStyle.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(spinStyle);

/* ============================================================
   7. PARALLAX SUAVE NO HERO
   ============================================================ */

const heroContent = document.querySelector('.hero-content');

function handleHeroParallax() {
  const scrollY = window.scrollY;
  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
  }
}

window.addEventListener('scroll', handleHeroParallax, { passive: true });

/* ============================================================
   8. NÚMERO STATS — contador animado ao entrar na view
   ============================================================ */

const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el) {
  const text = el.textContent;
  const suffix = text.replace(/[0-9]/g, '');
  const target = parseInt(text.replace(/\D/g, ''), 10);

  if (isNaN(target) || target === 0) return;

  let current = 0;
  const duration = 1200;
  const stepTime = Math.max(20, Math.floor(duration / target));
  const increment = Math.ceil(target / (duration / stepTime));

  const counter = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(counter);
  }, stepTime);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => {
  const text = el.textContent;
  const hasNumber = /[0-9]/.test(text);
  if (hasNumber) statsObserver.observe(el);
});

/* ============================================================
   9. HOVER GLOW NOS CARDS DE MARCAS (mouse tracking)
   ============================================================ */

const marcaCards = document.querySelectorAll('.marca-card:not(.marca-cta)');

marcaCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `translateY(-4px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ============================================================
   10. WHATSAPP FLOAT — aparece após scroll
   ============================================================ */

const whatsappFloat = document.querySelector('.whatsapp-float');

function handleFloatVisibility() {
  if (window.scrollY > 300) {
    whatsappFloat.style.opacity = '1';
    whatsappFloat.style.transform = 'scale(1)';
  } else {
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.transform = 'scale(0.8)';
  }
}

if (whatsappFloat) {
  whatsappFloat.style.opacity = '0';
  whatsappFloat.style.transform = 'scale(0.8)';
  whatsappFloat.style.transition = 'opacity 0.3s ease, transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease';
  window.addEventListener('scroll', handleFloatVisibility, { passive: true });
  handleFloatVisibility();
}

/* ============================================================
   11. INPUT MASK — WhatsApp field
   ============================================================ */

const whatsappInput = document.getElementById('whatsapp');

if (whatsappInput) {
  whatsappInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';

    if (value.length > 0) formatted = '(' + value.substring(0, 2);
    if (value.length >= 3) formatted += ') ' + value.substring(2, 7);
    if (value.length >= 8) formatted += '-' + value.substring(7, 11);

    e.target.value = formatted;
  });
}

/* ============================================================
   12. PAGE LOAD ANIMATION
   ============================================================ */

window.addEventListener('DOMContentLoaded', () => {
  // Força o hero a aparecer imediatamente
  const heroReveal = document.querySelector('.hero .reveal');
  if (heroReveal) {
    setTimeout(() => heroReveal.classList.add('visible'), 200);
  }

  const heroRight = document.querySelector('.hero .reveal-right');
  if (heroRight) {
    setTimeout(() => heroRight.classList.add('visible'), 400);
  }
});

/* ============================================================
   13. PRELOADER SUAVE
   ============================================================ */

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.4s ease';

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
