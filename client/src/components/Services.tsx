interface ServicesProps {
  onServiceClick: (serviceType: string) => void;
}

export default function Services({ onServiceClick }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white" data-testid="services-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Наши <span className="text-gradient">услуги</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Полный спектр экспертных услуг для физических и юридических лиц. 
            Профессиональные заключения для суда, банков, нотариусов и сделок.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Construction Technical Expertise */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-construction">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-hard-hat text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Строительно-технические экспертизы</h3>
            <p className="text-muted-foreground mb-6">
              Экспертиза качества строительных работ, технического состояния зданий и сооружений, 
              соответствия проектной документации и строительным нормам.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: 5-15 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 15 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Контроль качества строительных работ и материалов</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Оценка технического состояния конструкций</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Проверка соответствия нормам ГОСТ и СНиП</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('construction')}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-colors"
              data-testid="button-service-construction"
            >
              Подробнее
            </button>
          </div>

          {/* Flood Damage Assessment */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-flood">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-tint text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Экспертизы после залива</h3>
            <p className="text-muted-foreground mb-6">
              Определение причин залива, оценка ущерба, установление виновных лиц 
              для судебных разбирательств и страховых случаев.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: 3-7 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 8 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Установление причин и источников залива</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Оценка размера ущерба и стоимости восстановления</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Определение виновных лиц</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('flood')}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-cyan-700 transition-colors"
              data-testid="button-service-flood"
            >
              Подробнее
            </button>
          </div>

          {/* Property Recognition as Residential */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-residential">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-home text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Признание дома жилым</h3>
            <p className="text-muted-foreground mb-6">
              Экспертиза для признания дома пригодным для проживания 
              (для материнского капитала, ипотеки и других целей).
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: 7-10 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 12 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Оценка пригодности для проживания</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Соответствие санитарным нормам</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Документы для материнского капитала</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('residential')}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-colors"
              data-testid="button-service-residential"
            >
              Подробнее
            </button>
          </div>

          {/* Commodity Expertise */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-commodity">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-box text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Товароведческая экспертиза</h3>
            <p className="text-muted-foreground mb-6">
              Анализ качества товаров и продукции, установление соответствия стандартам, 
              определение причин возникновения дефектов.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: 7-10 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 15 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Анализ качества товаров и продукции</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Установление соответствия стандартам ТУ</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Выявление причин возникновения дефектов</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('commodity')}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-colors"
              data-testid="button-service-commodity"
            >
              Подробнее
            </button>
          </div>

          {/* Valuation Expertise */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-valuation">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-calculator text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Оценочные экспертизы</h3>
            <p className="text-muted-foreground mb-6">
              Профессиональная оценка любого вида имущества для суда, сделок, 
              кредитования и иных целей. Подготовка юридически значимых отчетов.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: 5-14 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 10 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Недвижимость всех типов</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Транспорт и оборудование</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Бизнес и нематериальные активы</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('valuation')}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-colors"
              data-testid="button-service-valuation"
            >
              Подробнее
            </button>
          </div>

          {/* Legal Expertise */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 service-hover border border-border flex flex-col h-full" data-testid="service-legal">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fas fa-gavel text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Судебные экспертизы</h3>
            <p className="text-muted-foreground mb-6">
              Комплексные судебные экспертизы по назначению суда или по инициативе сторон. 
              Профессиональные заключения для арбитражных и гражданских дел.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <i className="fas fa-clock text-muted-foreground mr-2"></i>
                <span>Срок: по регламенту суда</span>
              </div>
              <div className="flex items-center text-sm">
                <i className="fas fa-ruble-sign text-muted-foreground mr-2"></i>
                <span>Стоимость: от 20 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Арбитражные споры</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Гражданские дела</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                <span>Досудебные заключения</span>
              </li>
            </ul>
            <button 
              onClick={() => onServiceClick('legal')}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-colors"
              data-testid="button-service-legal"
            >
              Подробнее
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
