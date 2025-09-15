export default function About() {
  return (
    <section id="about" className="py-20 bg-white" data-testid="about-section">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              О компании ООО «РИМОСТ»
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Мы являемся ведущей экспертной организацией в Москве с более чем
              12-летним опытом работы. Наша команда состоит из
              высококвалифицированных экспертов, имеющих соответствующие
              аттестаты и многолетний практический опыт.
            </p>

            <div className="space-y-6">
              <div
                className="flex items-start space-x-4"
                data-testid="feature-certified"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-medal text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Аккредитованные эксперты
                  </h3>
                  <p className="text-muted-foreground">
                    Все наши специалисты имеют действующие аттестаты и регулярно
                    проходят повышение квалификации
                  </p>
                </div>
              </div>

              <div
                className="flex items-start space-x-4"
                data-testid="feature-equipment"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-tools text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Современное оборудование
                  </h3>
                  <p className="text-muted-foreground">
                    Используем поверенное измерительное оборудование и
                    современные методики исследования
                  </p>
                </div>
              </div>

              <div
                className="flex items-start space-x-4"
                data-testid="feature-deadlines"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-clock text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Соблюдение сроков
                  </h3>
                  <p className="text-muted-foreground">
                    Гарантируем выполнение работ в установленные сроки без
                    потери качества
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div
              className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border"
              data-testid="about-stats"
            >
              <div className="text-center">
                <div
                  className="text-3xl lg:text-4xl font-bold text-primary mb-2"
                  data-testid="stat-projects"
                >
                  500+
                </div>
                <div className="text-sm text-muted-foreground">
                  Экспертиз проведено
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-3xl lg:text-4xl font-bold text-primary mb-2"
                  data-testid="stat-years"
                >
                  12
                </div>
                <div className="text-sm text-muted-foreground">Лет опыта</div>
              </div>
              <div className="text-center">
                <div
                  className="text-3xl lg:text-4xl font-bold text-primary mb-2"
                  data-testid="stat-satisfaction"
                >
                  98%
                </div>
                <div className="text-sm text-muted-foreground">
                  Довольных клиентов
                </div>
              </div>
            </div>
          </div>

          <div className="relative" data-testid="about-image">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=1000"
              alt="Команда профессиональных экспертов ООО РИМОСТ"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-team"
            />

            {/* Certification badge */}
            <div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-border"
              data-testid="certification-badge"
            >
              <div className="text-center">
                <i className="fas fa-certificate text-4xl mb-3 text-[#1bb052]"></i>
                <div className="font-bold text-lg">Аттестованы</div>
                <div className="text-sm text-muted-foreground">
                  Министерством юстиции
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
