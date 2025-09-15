import {
  HardHat,
  Droplets,
  Home,
  Package,
  Calculator,
  Scale,
  Clock,
  DollarSign,
  Check,
} from "lucide-react";

interface ServicesProps {
  onServiceClick: (serviceType: string) => void;
}

export default function Services({ onServiceClick }: ServicesProps) {
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
      data-testid="services-section"
    >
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
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-construction"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300 group-hover:scale-110">
              <HardHat className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Строительно-технические экспертизы
            </h3>
            <p className="text-muted-foreground mb-6">
              Экспертиза качества строительных работ, технического состояния
              зданий и сооружений, соответствия проектной документации и
              строительным нормам.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: 5-15 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 15 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Контроль качества строительных работ и материалов</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Оценка технического состояния конструкций</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Проверка соответствия нормам ГОСТ и СНиП</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("construction")}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              data-testid="button-service-construction"
            >
              Подробнее
            </button>
          </div>

          {/* Flood Damage Assessment */}
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-flood"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-cyan-600 group-hover:to-cyan-700 transition-all duration-300 group-hover:scale-110">
              <Droplets className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Экспертизы после залива</h3>
            <p className="text-muted-foreground mb-6">
              Определение причин залива, оценка ущерба, установление виновных
              лиц для судебных разбирательств и страховых случаев.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: 3-7 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 8 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Установление причин и источников залива</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Оценка размера ущерба и стоимости восстановления</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Определение виновных лиц</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("flood")}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              data-testid="button-service-flood"
            >
              Подробнее
            </button>
          </div>

          {/* Property Recognition as Residential */}
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-residential"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-green-600 group-hover:to-green-700 transition-all duration-300 group-hover:scale-110">
              <Home className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Признание дома жилым</h3>
            <p className="text-muted-foreground mb-6">
              Экспертиза для признания дома пригодным для проживания (для
              материнского капитала, ипотеки и других целей).
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: 7-10 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 12 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Оценка пригодности для проживания</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Соответствие санитарным нормам</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Документы для материнского капитала</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("residential")}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              data-testid="button-service-residential"
            >
              Подробнее
            </button>
          </div>

          {/* Commodity Expertise */}
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-commodity"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-purple-600 group-hover:to-purple-700 transition-all duration-300 group-hover:scale-110">
              <Package className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Товароведческая экспертиза
            </h3>
            <p className="text-muted-foreground mb-6">
              Анализ качества товаров и продукции, установление соответствия
              стандартам, определение причин возникновения дефектов.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: 7-10 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 15 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Анализ качества товаров и продукции</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Установление соответствия стандартам ТУ</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Выявление причин возникновения дефектов</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("commodity")}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              data-testid="button-service-commodity"
            >
              Подробнее
            </button>
          </div>

          {/* Valuation Expertise */}
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-valuation"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-orange-600 group-hover:to-orange-700 transition-all duration-300 group-hover:scale-110">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Оценочные экспертизы</h3>
            <p className="text-muted-foreground mb-6">
              Профессиональная оценка любого вида имущества для суда, сделок,
              кредитования и иных целей. Подготовка юридически значимых отчетов.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: 5-14 дней</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 10 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Недвижимость всех типов</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Транспорт и оборудование</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Бизнес и нематериальные активы</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("valuation")}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              data-testid="button-service-valuation"
            >
              Подробнее
            </button>
          </div>

          {/* Legal Expertise */}
          <div
            className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-border flex flex-col h-full group cursor-pointer"
            data-testid="service-legal"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-red-600 group-hover:to-red-700 transition-all duration-300 group-hover:scale-110">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Судебные экспертизы</h3>
            <p className="text-muted-foreground mb-6">
              Комплексные судебные экспертизы по назначению суда или по
              инициативе сторон. Профессиональные заключения для арбитражных и
              гражданских дел.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Срок: по регламенту суда</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground mr-2" />
                <span>Стоимость: от 20 000 ₽</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-grow">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Арбитражные споры</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Гражданские дела</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                <span>Досудебные заключения</span>
              </li>
            </ul>
            <button
              onClick={() => onServiceClick("legal")}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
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
