// ========== TELA DE LOADING ==========
const loadingScreen = document.querySelector('.loading-screen');
const loadingButton = document.querySelector('.loading-button');

// Adiciona classe no body para bloquear scroll
document.body.classList.add('loading-active');

loadingButton.addEventListener('click', () => {
    // Adiciona classe de clique no botão (expande e some)
    loadingButton.classList.add('clicked');
    
    // Após 0.5s, inicia a transição da tela (preto -> branco -> transparente)
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
    }, 500);
    
    // Após 2s, remove completamente e libera o scroll
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.classList.remove('loading-active');
    }, 2000);
});

// Remove a tela de loading automaticamente após 10 segundos
setTimeout(() => {
    if (!loadingScreen.classList.contains('hidden')) {
        loadingButton.classList.add('clicked');
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
        }, 500);
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.classList.remove('loading-active');
        }, 2000);
    }
}, 10000);

// ========== MENU MOBILE ==========
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    menu.classList.toggle('active');
});

// Fecha o menu ao clicar em um link
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        menu.classList.remove('active');
    });
});

// ========== CARROSSEL ==========
let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    items.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    items[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % items.length;
    showSlide(currentIndex);
}

function currentSlide(index) {
    currentIndex = index;
    showSlide(currentIndex);
}

// Muda o slide automaticamente a cada 5 segundos
setInterval(nextSlide, 5000);

// ========== SCROLL SUAVE ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});

// ========== ANIMAÇÃO DE FADE IN AO ROLAR ==========
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observa todos os elementos com a classe fade-in
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// ========== HEADER COM FUNDO AO ROLAR ==========
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});