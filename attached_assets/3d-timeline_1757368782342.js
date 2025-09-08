// 3D Animated Timeline
// Interactive timeline showing expertise stages

class Timeline3D {
    constructor() {
        this.timeline = document.querySelector('.stages');
        this.stages = document.querySelectorAll('.stage');
        this.init();
    }

    init() {
        if (!this.timeline) return;
        
        this.setupTimeline();
        this.setupStages();
        this.setupAnimations();
    }

    setupTimeline() {
        // Add 3D perspective to timeline
        this.timeline.style.perspective = '1000px';
        this.timeline.style.transformStyle = 'preserve-3d';
        
        // Create timeline connector
        this.createTimelineConnector();
    }

    createTimelineConnector() {
        const connector = document.createElement('div');
        connector.className = 'timeline-connector';
        connector.style.cssText = `
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0;
            width: 4px;
            background: linear-gradient(180deg, #2563eb, #1e40af, #1e293b);
            transform: translateX(-50%);
            z-index: 1;
        `;
        
        this.timeline.appendChild(connector);
        
        // Add timeline nodes
        this.addTimelineNodes();
    }

    addTimelineNodes() {
        this.stages.forEach((stage, index) => {
            const node = document.createElement('div');
            node.className = 'timeline-node';
            node.style.cssText = `
                position: absolute;
                left: 50%;
                top: ${stage.offsetTop + stage.offsetHeight / 2}px;
                width: 20px;
                height: 20px;
                background: linear-gradient(135deg, #2563eb, #1e40af);
                border: 4px solid white;
                border-radius: 50%;
                transform: translateX(-50%);
                z-index: 2;
                box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3);
                transition: all 0.3s ease;
            `;
            
            // Add pulse animation
            const pulse = document.createElement('div');
            pulse.className = 'timeline-pulse';
            pulse.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 100%;
                height: 100%;
                background: rgba(37, 99, 235, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: timelinePulse 2s infinite;
                animation-delay: ${index * 0.5}s;
            `;
            
            node.appendChild(pulse);
            this.timeline.appendChild(node);
            
            // Add hover effect
            node.addEventListener('mouseenter', () => this.onNodeHover(node, stage));
            node.addEventListener('mouseleave', () => this.onNodeLeave(node));
        });
    }

    setupStages() {
        this.stages.forEach((stage, index) => {
            // Add 3D transform styles
            stage.style.transformStyle = 'preserve-3d';
            stage.style.transition = 'all 0.6s ease';
            
            // Add entrance animation
            stage.style.opacity = '0';
            stage.style.transform = 'translateX(-100px) rotateY(20deg)';
            
            // Add hover effects
            stage.addEventListener('mouseenter', () => this.onStageHover(stage));
            stage.addEventListener('mouseleave', () => this.onStageLeave(stage));
            
            // Add click for mobile
            stage.addEventListener('click', () => this.onStageClick(stage));
        });
    }

    setupAnimations() {
        // Create intersection observer for entrance animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0) rotateY(0deg)';
                    }, index * 200);
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        });
        
        this.stages.forEach(stage => observer.observe(stage));
    }

    onNodeHover(node, stage) {
        node.style.transform = 'translateX(-50%) scale(1.2)';
        node.style.boxShadow = '0 8px 30px rgba(37, 99, 235, 0.5)';
        
        // Highlight corresponding stage
        stage.style.transform = 'translateX(20px) rotateY(-10deg) scale(1.05)';
        stage.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.2)';
    }

    onNodeLeave(node) {
        node.style.transform = 'translateX(-50%) scale(1)';
        node.style.boxShadow = '0 4px 20px rgba(37, 99, 235, 0.3)';
    }

    onStageHover(stage) {
        if (window.innerWidth > 768) {
            stage.style.transform = 'translateX(20px) rotateY(-10deg) scale(1.05)';
            stage.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.2)';
        }
    }

    onStageLeave(stage) {
        if (window.innerWidth > 768) {
            stage.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
            stage.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        }
    }

    onStageClick(stage) {
        if (window.innerWidth <= 768) {
            const isExpanded = stage.classList.contains('expanded');
            
            if (isExpanded) {
                stage.classList.remove('expanded');
                stage.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
            } else {
                stage.classList.add('expanded');
                stage.style.transform = 'translateX(20px) rotateY(-10deg) scale(1.05)';
            }
        }
    }
}

// Add CSS for 3D timeline
const timelineStyle = document.createElement('style');
timelineStyle.textContent = `
    .stages {
        position: relative;
        padding: 40px 0;
    }
    
    .stage {
        position: relative;
        margin-bottom: 60px;
        padding: 30px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(0, 0, 0, 0.05);
        transform-style: preserve-3d;
        transition: all 0.6s ease;
    }
    
    .stage:nth-child(even) {
        margin-left: 50%;
        transform: translateX(-50px);
    }
    
    .stage:nth-child(odd) {
        margin-right: 50%;
        transform: translateX(50px);
    }
    
    .stage:hover {
        transform: translateX(20px) rotateY(-10deg) scale(1.05);
        box-shadow: 0 20px 40px rgba(37, 99, 235, 0.2);
    }
    
    .timeline-connector {
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(180deg, #2563eb, #1e40af, #1e293b);
        transform: translateX(-50%);
        z-index: 1;
    }
    
    .timeline-node {
        position: absolute;
        left: 50%;
        width: 20px;
        height: 20px;
        background: linear-gradient(135deg, #2563eb, #1e40af);
        border: 4px solid white;
        border-radius: 50%;
        transform: translateX(-50%);
        z-index: 2;
        box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3);
        transition: all 0.3s ease;
    }
    
    .timeline-pulse {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        height: 100%;
        background: rgba(37, 99, 235, 0.3);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: timelinePulse 2s infinite;
    }
    
    @keyframes timelinePulse {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }
    
    .stage-number {
        position: absolute;
        top: -15px;
        left: 30px;
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, #2563eb, #1e40af);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        font-size: 1.2rem;
        box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3);
    }
    
    .stage-content {
        margin-left: 60px;
    }
    
    .stage-title {
        font-size: 1.5rem;
        font-weight: 600;
        color: #1e293b;
        margin-bottom: 1rem;
    }
    
    .stage-description {
        color: #64748b;
        line-height: 1.6;
        margin-bottom: 1rem;
    }
    
    .stage-duration {
        font-size: 0.9rem;
        color: #2563eb;
        font-weight: 500;
    }
    
    @media (max-width: 768px) {
        .stages {
            padding: 20px 0;
        }
        
        .stage {
            margin: 0 0 40px 0 !important;
            transform: none !important;
        }
        
        .stage:hover {
            transform: none !important;
        }
        
        .timeline-connector {
            left: 30px;
        }
        
        .timeline-node {
            left: 30px;
        }
        
        .stage-number {
            left: -20px;
        }
        
        .stage-content {
            margin-left: 0;
        }
    }
`;
document.head.appendChild(timelineStyle);

// Initialize 3D timeline when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new Timeline3D();
}); 