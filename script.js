window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 800);
    }
});

const menuBtn = document.getElementById('menu-btn');
const dropdownMenu = document.getElementById('dropdown-menu');
const closeBtn = document.getElementById('close-btn');

if (menuBtn && dropdownMenu && closeBtn) {
    menuBtn.addEventListener('click', () => {
        dropdownMenu.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        dropdownMenu.style.display = 'none';
    });
}

const carModelsData = [
    {
        logo: "URUS",
        slogan: "URUS AT ITS PEAK",
        title: "URUS SE",
        subtitle: "PERFORMANTE",
        power: "812 CV",
        speed: "312 KM/H",
        accel: "3.3 S",
        img: "Perfomante.webp"
    },
    {
        logo: "TEMERARIO",
        slogan: "ALLEGRIA UR-MOMENT",
        title: "TEMERARIO",
        subtitle: "V8 TWIN-TURBO",
        power: "920 CV",
        speed: "343 KM/H",
        accel: "2.7 S",
        img: "Temerario.webp"
    },
    {
        logo: "REVUELTO",
        slogan: "FROM NOW ON",
        title: "REVUELTO",
        subtitle: "V12 HIBRIDO",
        power: "1015 CV",
        speed: "350 KM/H",
        accel: "2.5 S",
        img: "Revuelto.png"
    }
];

let currentIndex = 0;
const carImages = document.querySelectorAll('.model-car-img');
const modelLogo = document.getElementById('model-logo');
const modelSlogan = document.getElementById('model-slogan');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');

const exploreDetailScreen = document.getElementById('explore-detail-screen');
const triggerExploreBtn = document.getElementById('trigger-explore-btn');
const detailBackBtn = document.getElementById('detail-back-btn');
const detailTitle = document.getElementById('detail-title');
const detailSubtitle = document.getElementById('detail-subtitle');
const specPower = document.getElementById('spec-power');
const specSpeed = document.getElementById('spec-speed');
const specAccel = document.getElementById('spec-accel');
const detailCarImg = document.getElementById('detail-car-img-detail');

function updateCarousel(index) {
    carImages.forEach((img, i) => {
        if (i === index) {
            img.classList.add('active-car');
        } else {
            img.classList.remove('active-car');
        }
    });

    modelLogo.textContent = carModelsData[index].logo;
    modelSlogan.textContent = carModelsData[index].slogan;
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % carModelsData.length;
        updateCarousel(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + carModelsData.length) % carModelsData.length;
        updateCarousel(currentIndex);
    });
}

// Rotación automática cada 1.5 segundos en Explorar el Modelo
let exploreInterval = null;
let exploreIndex = 0;

function showNextExploreCar() {
    exploreIndex = (exploreIndex + 1) % carModelsData.length;
    const currentData = carModelsData[exploreIndex];
    
    detailTitle.innerHTML = `${currentData.title} <span class="detail-subtitle-inline" id="detail-subtitle">${currentData.subtitle}</span>`;
    specPower.textContent = currentData.power;
    specSpeed.textContent = currentData.speed;
    specAccel.textContent = currentData.accel;
    detailCarImg.src = currentData.img;
}

if (triggerExploreBtn && exploreDetailScreen) {
    triggerExploreBtn.addEventListener('click', () => {
        exploreIndex = currentIndex;
        const currentData = carModelsData[exploreIndex];
        
        detailTitle.innerHTML = `${currentData.title} <span class="detail-subtitle-inline" id="detail-subtitle">${currentData.subtitle}</span>`;
        specPower.textContent = currentData.power;
        specSpeed.textContent = currentData.speed;
        specAccel.textContent = currentData.accel;
        detailCarImg.src = currentData.img;

        exploreDetailScreen.classList.add('active');

        if (exploreInterval) clearInterval(exploreInterval);
        exploreInterval = setInterval(showNextExploreCar, 1500); // 1.5 segundos
    });
}

if (detailBackBtn && exploreDetailScreen) {
    detailBackBtn.addEventListener('click', () => {
        exploreDetailScreen.classList.remove('active');
        if (exploreInterval) {
            clearInterval(exploreInterval);
            exploreInterval = null;
        }
    });
}

// Pantalla de Configuración y gestión de colores neutros
const triggerConfigBtn = document.getElementById('trigger-config-btn');
const configuratorScreen = document.getElementById('configurator-screen');
const configBackBtn = document.getElementById('config-back-btn');
const loadingScreen = document.getElementById('loading-screen');

if (triggerConfigBtn && configuratorScreen) {
    triggerConfigBtn.addEventListener('click', () => {
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
            loadingScreen.style.opacity = '1';
            
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    configuratorScreen.classList.add('active');
                }, 500);
            }, 800);
        } else {
            configuratorScreen.classList.add('active');
        }
    });
}

if (configBackBtn && configuratorScreen) {
    configBackBtn.addEventListener('click', () => {
        configuratorScreen.classList.remove('active');
    });
}

const configModelTabs = document.querySelectorAll('.config-model-tab');
const configCarImg = document.getElementById('config-car-img');
const colorOptionCards = document.querySelectorAll('.color-option-card');
const colorNameDisplay = document.getElementById('color-name-display');

configModelTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        configModelTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const newImgSrc = tab.getAttribute('data-img');
        configCarImg.src = newImgSrc;
        
        colorOptionCards.forEach(c => c.classList.remove('active'));
        colorOptionCards[0].classList.add('active');
        configCarImg.style.filter = 'none';
        if (colorNameDisplay) colorNameDisplay.textContent = "NEGRO / ORIGINAL";
    });
});

colorOptionCards.forEach(card => {
    card.addEventListener('click', () => {
        colorOptionCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const colorType = card.getAttribute('data-color');
        const colorLabel = card.getAttribute('data-color-label');

        if (colorType === 'original') {
            configCarImg.style.filter = 'none';
        } else if (colorType === 'white') {
            configCarImg.style.filter = 'grayscale(100%) brightness(2.1) contrast(1.1)';
        } else if (colorType === 'silver') {
            configCarImg.style.filter = 'grayscale(80%) brightness(1.3) contrast(1.2)';
        }
        
        if (colorNameDisplay) {
            colorNameDisplay.textContent = colorLabel;
        }
    });
});