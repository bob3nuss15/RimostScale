// 3D Animated Service Cards
// Cards that flip and show additional information

class ServiceCard3D {
    constructor() {
        this.cards = document.querySelectorAll('.service-card');
        this.init();
    }

    init() {
        this.cards.forEach((card, index) => {
            this.setupCard(card, index);
        });
    }

    setupCard(card, index) {
        // Add 3D transform styles
        card.style.transformStyle = 'preserve-3d';
        card.style.transition = 'transform 0.6s ease-in-out';
        
        // Create back side content
        const backContent = this.createBackContent(card);
        card.appendChild(backContent);
        
        // Add hover effects
        card.addEventListener('mouseenter', () => this.onCardHover(card));
        card.addEventListener('mouseleave', () => this.onCardLeave(card));
        
        // Add click for mobile
        card.addEventListener('click', () => this.onCardClick(card));
        
        // Add entrance animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) rotateX(20deg)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) rotateX(0deg)';
        }, index * 200);
    }

    createBackContent(card) {
        const backDiv = document.createElement('div');
        backDiv.className = 'service-card-back';
        backDiv.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1e40af, #2563eb);
            color: white;
            border-radius: 16px;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            transform: rotateY(180deg);
            backface-visibility: hidden;
        `;
        
        // Get service type from card
        const serviceTitle = card.querySelector('.service-title')?.textContent || 'Услуга';
        const serviceType = this.getServiceType(serviceTitle);
        
        backDiv.innerHTML = `
            <div class="back-icon">${this.getServiceIcon(serviceType)}</div>
            <h4 class="back-title">${serviceTitle}</h4>
            <p class="back-description">${this.getServiceDescription(serviceType)}</p>
            <div class="back-features">
                ${this.getServiceFeatures(serviceType).map(feature => 
                    `<div class="back-feature">✓ ${feature}</div>`
                ).join('')}
            </div>
            <button class="btn btn-outline-white" onclick="openModal('expertise')">
                Заказать
            </button>
        `;
        
        return backDiv;
    }

    getServiceType(title) {
        const titleLower = title.toLowerCase();
        if (titleLower.includes('строительн')) return 'building';
        if (titleLower.includes('залив')) return 'flood';
        if (titleLower.includes('жилым')) return 'house';
        if (titleLower.includes('оценк')) return 'valuation';
        if (titleLower.includes('судебн')) return 'court';
        if (titleLower.includes('ремонт')) return 'repair';
        return 'general';
    }

    getServiceIcon(type) {
        const icons = {
            building: '🏗️',
            flood: '💧',
            house: '🏠',
            valuation: '💰',
            court: '⚖️',
            repair: '🔧',
            general: '📋'
        };
        return icons[type] || icons.general;
    }

    getServiceDescription(type) {
        const descriptions = {
            building: 'Профессиональная оценка строительных конструкций и качества работ',
            flood: 'Детальный анализ повреждений после затопления помещений',
            house: 'Экспертиза для признания дома пригодным для проживания',
            valuation: 'Точная оценка стоимости недвижимости для судебных споров',
            court: 'Полный спектр судебных экспертиз с гарантией качества',
            repair: 'Проверка качества выполненных ремонтных работ',
            general: 'Профессиональная экспертиза любой сложности'
        };
        return descriptions[type] || descriptions.general;
    }

    getServiceFeatures(type) {
        const features = {
            building: ['Поверенное оборудование', 'Сертифицированные эксперты', 'Быстрые сроки'],
            flood: ['Детальный анализ', 'Фотофиксация', 'Расчет ущерба'],
            house: ['Проверка коммуникаций', 'Оценка безопасности', 'Соответствие нормам'],
            valuation: ['Рыночная оценка', 'Анализ документов', 'Обоснование стоимости'],
            court: ['Судебная практика', 'Гарантия результата', 'Поддержка в суде'],
            repair: ['Проверка материалов', 'Оценка качества', 'Рекомендации по исправлению'],
            general: ['Профессионализм', 'Надежность', 'Результат']
        };
        return features[type] || features.general;
    }

    onCardHover(card) {
        if (window.innerWidth > 768) {
            card.style.transform = 'rotateY(180deg) scale(1.05)';
            card.style.boxShadow = '0 25px 50px rgba(37, 99, 235, 0.3)';
        }
    }

    onCardLeave(card) {
        if (window.innerWidth > 768) {
            card.style.transform = 'rotateY(0deg) scale(1)';
            card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        }
    }

    onCardClick(card) {
        if (window.innerWidth <= 768) {
            const isFlipped = card.style.transform.includes('rotateY(180deg)');
            if (isFlipped) {
                card.style.transform = 'rotateY(0deg)';
            } else {
                card.style.transform = 'rotateY(180deg)';
            }
        }
    }
}

// Initialize 3D cards when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ServiceCard3D();
});

// Add CSS for 3D cards
const style = document.createElement('style');
style.textContent = `
    .service-card {
        position: relative;
        transform-style: preserve-3d;
        transition: transform 0.6s ease-in-out, box-shadow 0.3s ease;
    }
    
    .service-card-back {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #1e40af, #2563eb);
        color: white;
        border-radius: 16px;
        padding: 2rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        transform: rotateY(180deg);
        backface-visibility: hidden;
    }
    
    .back-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    }
    
    .back-title {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 1rem;
        color: white;
    }
    
    .back-description {
        font-size: 1rem;
        margin-bottom: 1.5rem;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.5;
    }
    
    .back-features {
        margin-bottom: 1.5rem;
    }
    
    .back-feature {
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
        color: rgba(255, 255, 255, 0.9);
    }
    
    .btn-outline-white {
        background: transparent;
        color: white;
        border: 2px solid white;
        padding: 10px 20px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 500;
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    .btn-outline-white:hover {
        background: white;
        color: #1e40af;
        transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
        .service-card {
            transform-style: flat;
        }
        
        .service-card-back {
            position: relative;
            transform: none;
            backface-visibility: visible;
            display: none;
        }
        
        .service-card.flipped .service-card-back {
            display: flex;
        }
    }
`;
document.head.appendChild(style); 
