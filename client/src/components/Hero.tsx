interface HeroProps {
  onConsultationClick: () => void;
  onExpertiseClick: () => void;
}

export default function Hero({ onConsultationClick, onExpertiseClick }: HeroProps) {
  return (
    <section className="hero-pattern pt-32 pb-20 min-h-screen flex items-center" data-testid="hero-section">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8 fade-in-up" data-testid="hero-content">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gradient">Профессиональная</span>
              <br />экспертиза в Москве
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              ООО «РИМОСТ» — ведущая экспертная организация, специализирующаяся на строительно-технических экспертизах, 
              оценке недвижимости для суда, товароведческих экспертизах. Работаем по всей России с аккредитованными экспертами.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onConsultationClick}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid="button-consultation"
              >
                Получить консультацию
              </button>
              <button 
                onClick={onExpertiseClick}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid="button-expertise"
              >
                Заказать экспертизу
              </button>
            </div>
            
            {/* Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8" data-testid="hero-stats">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-expertise">500+</div>
                <div className="text-sm text-muted-foreground">Экспертиз проведено</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-experience">12</div>
                <div className="text-sm text-muted-foreground">Лет опыта</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-satisfaction">98%</div>
                <div className="text-sm text-muted-foreground">Довольных клиентов</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative" data-testid="hero-image">
            {/* Professional expert examining construction materials */}
            <img 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&h=800" 
              alt="Профессиональный эксперт проводит строительно-техническую экспертизу" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="hero-main-image"
            />
            
            {/* Floating Info Cards */}
            <div className="absolute -right-4 top-1/4 space-y-4" data-testid="floating-cards">
              <div className="glass-effect p-4 rounded-xl shadow-lg animate-pulse" data-testid="card-construction">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <i className="fas fa-hammer text-white"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Строительная</div>
                    <div className="text-xs text-muted-foreground">экспертиза</div>
                  </div>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-xl shadow-lg animate-pulse" style={{animationDelay: '0.2s'}} data-testid="card-valuation">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <i className="fas fa-home text-white"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Оценка</div>
                    <div className="text-xs text-muted-foreground">недвижимости</div>
                  </div>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-xl shadow-lg animate-pulse" style={{animationDelay: '0.4s'}} data-testid="card-legal">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <i className="fas fa-gavel text-white"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Судебная</div>
                    <div className="text-xs text-muted-foreground">экспертиза</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
