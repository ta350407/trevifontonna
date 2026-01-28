// Simple initialization - no animations
document.addEventListener('DOMContentLoaded', () => {

    // Subtle hover effects for images
    const images = document.querySelectorAll('.main-photo, .fact-photo, .comparison-img');
    
    images.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const target = document.getElementById(targetId) || document.querySelector(href);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Remove the old text reveal animation - now handled by scroll observer
    // Text elements will fade in with their parent containers

    // Fake Ads System
    initFakeAds();

});

// Fake Ads System
const fakeAds = [
    {
        title: "Gelato Express",
        text: "Il miglior gelato a Roma! Solo 2 euro!",
        position: "bottom-right"
    },
    {
        title: "Tour Roma",
        text: "Visita tutti i monumenti! Sconto 50%!",
        position: "top-right"
    },
    {
        title: "Pizza Autentica",
        text: "Pizza napoletana tradizionale. Ordina ora!",
        position: "bottom-left"
    },
    {
        title: "Hotel Centrale",
        text: "Camera con vista sulla fontana. Prenota subito!",
        position: "top-left"
    },
    {
        title: "Souvenir Shop",
        text: "Ricordi di Roma! Statuine e cartoline!",
        position: "bottom-right"
    },
    {
        title: "Caffè Italiano",
        text: "Il vero espresso italiano. Vieni a provarlo!",
        position: "top-right"
    },
    {
        title: "Banane Gratis",
        text: "Banane gratis per ogni bambino! Porta i tuoi figli!",
        position: "bottom-left"
    },
    {
        title: "Monete Magiche",
        text: "Monete speciali per la fontana! Portano più fortuna!",
        position: "top-left"
    },
    {
        title: "Selfie Express",
        text: "Servizio selfie professionale! Foto perfette garantite!",
        position: "bottom-right"
    },
    {
        title: "Acqua Potabile",
        text: "Acqua fresca della fontana! Porta la tua bottiglia!",
        position: "top-right"
    },
    {
        title: "Guida Turistica",
        text: "Tours personalizzati! Scopri tutti i segreti di Roma!",
        position: "bottom-left"
    },
    {
        title: "Gelato Banane",
        text: "Gelato al sapore di banana! Solo oggi!",
        position: "top-left"
    }
];

function initFakeAds() {
    // Show first ad after 5 seconds
    setTimeout(() => {
        showFakeAd();
    }, 5000);

    // Show ads periodically (every 20-30 seconds)
    setInterval(() => {
        if (Math.random() > 0.3) { // 70% chance
            showFakeAd();
        }
    }, 20000);
}

function showFakeAd() {
    // Don't show if there's already an ad
    if (document.querySelector('.fake-ad')) {
        return;
    }

    const ad = fakeAds[Math.floor(Math.random() * fakeAds.length)];
    const adElement = document.createElement('div');
    adElement.className = 'fake-ad';
    adElement.classList.add(`fake-ad-${ad.position}`);
    
    adElement.innerHTML = `
        <button class="fake-ad-close" onclick="closeFakeAd(this)">×</button>
        <div class="fake-ad-content">
            <div class="fake-ad-badge">AD</div>
            <h3>${ad.title}</h3>
            <p>${ad.text}</p>
            <button class="fake-ad-button">Scopri di più</button>
        </div>
    `;

    document.body.appendChild(adElement);

    // Animate in
    setTimeout(() => {
        adElement.classList.add('show');
    }, 10);

    // Auto-close after 8 seconds
    setTimeout(() => {
        if (adElement.parentNode) {
            closeFakeAd(adElement.querySelector('.fake-ad-close'));
        }
    }, 8000);
}

function closeFakeAd(button) {
    const ad = button.closest('.fake-ad');
    if (ad) {
        ad.classList.remove('show');
        setTimeout(() => {
            ad.remove();
        }, 300);
    }
}

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    nav a, .info-box, .tip-box, .warning-box {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);
