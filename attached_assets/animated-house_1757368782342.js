// Animated House Photo for RIMOST Website
// Beautiful house image with smooth animations and effects

class AnimatedHouse {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.init();
    }

    init() {
        if (!this.container) return;
        
        this.createHouseImage();
        this.createFloatingElements();
        this.setupAnimations();
        this.setupEventListeners();
    }

    createHouseImage() {
        // Создаем основной контейнер для дома
        const houseContainer = document.createElement('div');
        houseContainer.className = 'house-container';
        houseContainer.style.cssText = `
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            border-radius: 16px;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        `;
        
        // Создаем изображение дома (можно заменить на реальное фото)
        const houseImage = document.createElement('div');
        houseImage.className = 'house-image';
        houseImage.style.cssText = `
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        `;
        
        // Создаем стилизованный дом из CSS
        const houseCSS = document.createElement('div');
        houseCSS.className = 'css-house';
        houseCSS.innerHTML = `
            <div class="house-main">
                <div class="house-roof"></div>
                <div class="house-body">
                    <div class="house-windows">
                        <div class="window window-1"></div>
                        <div class="window window-2"></div>
                        <div class="window window-3"></div>
                        <div class="window window-4"></div>
                        <div class="window window-5"></div>
                        <div class="window window-6"></div>
                    </div>
                    <div class="house-door"></div>
                    <div class="house-balcony"></div>
                </div>
                <div class="house-foundation"></div>
            </div>
        `;
        
        houseImage.appendChild(houseCSS);
        houseContainer.appendChild(houseImage);
        
        // Добавляем анимированные элементы
        this.addAnimatedElements(houseContainer);
        
        this.container.appendChild(houseContainer);
    }

    addAnimatedElements(container) {
        // Анимированные облака
        this.createClouds(container);
        
        // Анимированные солнечные лучи
        this.createSunRays(container);
        
        // Плавающие листья
        this.createFloatingLeaves(container);
        
        // Световые эффекты
        this.createLightEffects(container);
    }

    createClouds(container) {
        const clouds = [
            { left: '10%', top: '15%', delay: 0, size: '60px' },
            { left: '70%', top: '25%', delay: 2, size: '80px' },
            { left: '40%', top: '10%', delay: 4, size: '50px' }
        ];
        
        clouds.forEach((cloud, index) => {
            const cloudElement = document.createElement('div');
            cloudElement.className = 'cloud';
            cloudElement.style.cssText = `
                position: absolute;
                left: ${cloud.left};
                top: ${cloud.top};
                width: ${cloud.size};
                height: ${cloud.size};
                background: rgba(255, 255, 255, 0.8);
                border-radius: 50px;
                opacity: 0;
                animation: floatCloud 8s ease-in-out infinite;
                animation-delay: ${cloud.delay}s;
            `;
            
            // Добавляем CSS анимацию
            if (!document.querySelector('#cloud-animations')) {
                const style = document.createElement('style');
                style.id = 'cloud-animations';
                style.textContent = `
                    @keyframes floatCloud {
                        0% {
                            opacity: 0;
                            transform: translateX(-100px) scale(0.8);
                        }
                        20% {
                            opacity: 0.8;
                        }
                        80% {
                            opacity: 0.8;
                        }
                        100% {
                            opacity: 0;
                            transform: translateX(100px) scale(1.2);
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            container.appendChild(cloudElement);
        });
    }

    createSunRays(container) {
        const sunRays = document.createElement('div');
        sunRays.className = 'sun-rays';
        sunRays.style.cssText = `
            position: absolute;
            top: 20px;
            right: 30px;
            width: 80px;
            height: 80px;
            opacity: 0.6;
            animation: rotateSun 20s linear infinite;
        `;
        
        // Создаем лучи солнца
        for (let i = 0; i < 8; i++) {
            const ray = document.createElement('div');
            ray.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 4px;
                height: 40px;
                background: linear-gradient(to bottom, #ffd700, transparent);
                transform-origin: 2px 20px;
                transform: translate(-50%, -50%) rotate(${i * 45}deg);
                border-radius: 2px;
            `;
            sunRays.appendChild(ray);
        }
        
        // Добавляем CSS анимацию
        if (!document.querySelector('#sun-animations')) {
            const style = document.createElement('style');
            style.id = 'sun-animations';
            style.textContent = `
                @keyframes rotateSun {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
        
        container.appendChild(sunRays);
    }

    createFloatingLeaves(container) {
        const leaves = [
            { left: '15%', delay: 0, color: '#059669' },
            { left: '45%', delay: 1.5, color: '#059669' },
            { left: '75%', delay: 3, color: '#059669' }
        ];
        
        leaves.forEach((leaf, index) => {
            const leafElement = document.createElement('div');
            leafElement.className = 'floating-leaf';
            leafElement.style.cssText = `
                position: absolute;
                left: ${leaf.left};
                top: -20px;
                width: 20px;
                height: 20px;
                background: ${leaf.color};
                border-radius: 50% 0 50% 0;
                opacity: 0.7;
                animation: fallLeaf 6s ease-in infinite;
                animation-delay: ${leaf.delay}s;
            `;
            
            // Добавляем CSS анимацию
            if (!document.querySelector('#leaf-animations')) {
                const style = document.createElement('style');
                style.id = 'leaf-animations';
                style.textContent = `
                    @keyframes fallLeaf {
                        0% {
                            opacity: 0;
                            transform: translateY(-20px) rotate(0deg);
                        }
                        10% {
                            opacity: 0.7;
                        }
                        90% {
                            opacity: 0.7;
                        }
                        100% {
                            opacity: 0;
                            transform: translateY(500px) rotate(360deg);
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            container.appendChild(leafElement);
        });
    }

    createLightEffects(container) {
        // Создаем световые блики
        const lightEffect = document.createElement('div');
        lightEffect.className = 'light-effect';
        lightEffect.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
            animation: lightSweep 4s ease-in-out infinite;
        `;
        
        // Добавляем CSS анимацию
        if (!document.querySelector('#light-animations')) {
            const style = document.createElement('style');
            style.id = 'light-animations';
            style.textContent = `
                @keyframes lightSweep {
                    0% { left: -100%; }
                    50% { left: 100%; }
                    100% { left: 100%; }
                }
            `;
            document.head.appendChild(style);
        }
        
        container.appendChild(lightEffect);
    }

    createFloatingElements() {
        // Создаем плавающие информационные карточки
        const infoCards = [
            { icon: '🏗️', text: 'Строительная экспертиза', color: '#059669' },
            { icon: '💧', text: 'Экспертиза после залива', color: '#059669' },
            { icon: '💰', text: 'Оценка недвижимости', color: '#059669' }
        ];
        
        infoCards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'info-card';
            cardElement.style.cssText = `
                position: absolute;
                top: ${20 + index * 80}px;
                right: 20px;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                padding: 12px 16px;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                display: flex;
                align-items: center;
                gap: 10px;
                transform: translateX(100px);
                opacity: 0;
                animation: slideInRight 0.6s ease forwards;
                animation-delay: ${index * 0.2}s;
                border-left: 4px solid ${card.color};
            `;
            
            cardElement.innerHTML = `
                <span class="info-icon" style="font-size: 1.5rem;">${card.icon}</span>
                <span class="info-text" style="font-size: 0.9rem; font-weight: 500; color: #1e293b;">${card.text}</span>
            `;
            
            this.container.appendChild(cardElement);
        });
        
        // Добавляем CSS анимацию
        if (!document.querySelector('#card-animations')) {
            const style = document.createElement('style');
            style.id = 'card-animations';
            style.textContent = `
                @keyframes slideInRight {
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupAnimations() {
        // Добавляем CSS стили для дома
        if (!document.querySelector('#house-styles')) {
            const style = document.createElement('style');
            style.id = 'house-styles';
            style.textContent = `
                .css-house {
                    position: relative;
                    width: 200px;
                    height: 200px;
                }
                
                .house-main {
                    position: relative;
                    width: 100%;
                    height: 100%;
                }
                
                .house-body {
                    position: absolute;
                    bottom: 40px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 120px;
                    height: 100px;
                    background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
                    border-radius: 8px 8px 0 0;
                    border: 2px solid #cbd5e1;
                }
                
                .house-roof {
                    position: absolute;
                    bottom: 140px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 0;
                    height: 0;
                    border-left: 70px solid transparent;
                    border-right: 70px solid transparent;
                    border-bottom: 50px solid #475569;
                    animation: roofGlow 3s ease-in-out infinite;
                }
                
                .house-foundation {
                    position: absolute;
                    bottom: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 140px;
                    height: 40px;
                    background: linear-gradient(135deg, #64748b, #475569);
                    border-radius: 8px;
                }
                
                .house-windows {
                    position: absolute;
                    top: 15px;
                    left: 10px;
                    right: 10px;
                }
                
                .window {
                    position: absolute;
                    width: 25px;
                    height: 35px;
                    background: linear-gradient(135deg, #87ceeb, #b0e0e6);
                    border: 2px solid #1e293b;
                    border-radius: 4px;
                    animation: windowGlow 4s ease-in-out infinite;
                }
                
                .window-1 { top: 0; left: 0; }
                .window-2 { top: 0; left: 35px; }
                .window-3 { top: 0; left: 70px; }
                .window-4 { top: 50px; left: 0; }
                .window-5 { top: 50px; left: 35px; }
                .window-6 { top: 50px; left: 70px; }
                
                .house-door {
                    position: absolute;
                    bottom: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 30px;
                    height: 60px;
                    background: linear-gradient(135deg, #8b4513, #a0522d);
                    border: 2px solid #654321;
                    border-radius: 4px 4px 0 0;
                }
                
                .house-balcony {
                    position: absolute;
                    top: 70px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 60px;
                    height: 20px;
                    background: linear-gradient(135deg, #64748b, #475569);
                    border-radius: 8px;
                    border: 2px solid #475569;
                }
                
                @keyframes roofGlow {
                    0%, 100% { filter: brightness(1); }
                    50% { filter: brightness(1.2); }
                }
                
                @keyframes windowGlow {
                    0%, 100% { filter: brightness(1); }
                    50% { filter: brightness(1.3); }
                }
                
                .house-container:hover .house-body {
                    transform: translateX(-50%) scale(1.05);
                    transition: transform 0.3s ease;
                }
                
                .house-container:hover .house-roof {
                    filter: brightness(1.1);
                    transition: filter 0.3s ease;
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupEventListeners() {
        // Добавляем интерактивность при наведении
        const houseContainer = this.container.querySelector('.house-container');
        if (houseContainer) {
            houseContainer.addEventListener('mouseenter', () => {
                this.addHoverEffects();
            });
            
            houseContainer.addEventListener('mouseleave', () => {
                this.removeHoverEffects();
            });
        }
    }

    addHoverEffects() {
        const house = this.container.querySelector('.css-house');
        if (house) {
            house.style.transform = 'scale(1.1)';
            house.style.transition = 'transform 0.3s ease';
        }
    }

    removeHoverEffects() {
        const house = this.container.querySelector('.css-house');
        if (house) {
            house.style.transform = 'scale(1)';
        }
    }
}

// Initialize animated house when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const animation = new AnimatedHouse('hero-3d-container');
}); 
