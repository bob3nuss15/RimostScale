import {
  Building,
  Home,
  Map,
  Store,
  Hammer,
  Car,
  Truck,
  Settings,
  Monitor,
  Factory,
  TrendingUp,
  FileText,
  Lightbulb,
  Scale,
  Check,
  Building2,
  Handshake,
} from "lucide-react";

export default function Valuation() {
  return (
    <section
      id="valuation"
      className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
      data-testid="valuation-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Оценочная экспертиза
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Профессиональная оценка любого вида имущества для судебных
            разбирательств, сделок, кредитования и иных юридически значимых
            целей.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Real Estate Valuation */}
          <div
            className="bg-white rounded-2xl p-8 shadow-lg border border-border hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group cursor-pointer"
            data-testid="valuation-real-estate"
          >
            <img
              src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
              alt="Документы для оценки недвижимости"
              className="rounded-xl mb-6 w-full h-48 object-cover"
              data-testid="img-real-estate-docs"
            />
            <h3 className="text-2xl font-bold mb-4">Оценка недвижимости</h3>
            <p className="text-muted-foreground mb-6">
              Определение рыночной, кадастровой и ликвидационной стоимости
              объектов недвижимости.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start group-hover:text-blue-600 transition-colors duration-300">
                <Building className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span>Квартиры и комнаты</span>
              </li>
              <li className="flex items-start group-hover:text-blue-600 transition-colors duration-300">
                <Home className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span>Дома, коттеджи, дачи</span>
              </li>
              <li className="flex items-start group-hover:text-blue-600 transition-colors duration-300">
                <Map className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span>Земельные участки</span>
              </li>
              <li className="flex items-start group-hover:text-blue-600 transition-colors duration-300">
                <Store className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span>Коммерческая недвижимость</span>
              </li>
              <li className="flex items-start group-hover:text-blue-600 transition-colors duration-300">
                <Hammer className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span>Объекты незавершенного строительства</span>
              </li>
            </ul>
          </div>

          {/* Movable Property Valuation */}
          <div
            className="bg-white rounded-2xl p-8 shadow-lg border border-border"
            data-testid="valuation-movable"
          >
            <img
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
              alt="Профессиональные инструменты для экспертизы транспорта"
              className="rounded-xl mb-6 w-full h-48 object-cover"
              data-testid="img-evaluation-tools"
            />
            <h3 className="text-2xl font-bold mb-4">
              Оценка движимого имущества
            </h3>
            <p className="text-muted-foreground mb-6">
              Установление стоимости движимого имущества для различных целей.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <i className="fas fa-car text-primary mr-3 mt-1"></i>
                <span>Легковые и грузовые автомобили</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-tractor text-primary mr-3 mt-1"></i>
                <span>Спецтехника и сельхозтехника</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-cogs text-primary mr-3 mt-1"></i>
                <span>Производственное оборудование</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-tv text-primary mr-3 mt-1"></i>
                <span>Бытовая и электронная техника</span>
              </li>
            </ul>
          </div>

          {/* Business Valuation */}
          <div
            className="bg-white rounded-2xl p-8 shadow-lg border border-border"
            data-testid="valuation-business"
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
              alt="Современный офис для оценки бизнеса"
              className="rounded-xl mb-6 w-full h-48 object-cover"
              data-testid="img-modern-office"
            />
            <h3 className="text-2xl font-bold mb-4">
              Оценка бизнеса и активов
            </h3>
            <p className="text-muted-foreground mb-6">
              Комплексный анализ стоимости предприятия и его нематериальных
              активов.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <i className="fas fa-industry text-primary mr-3 mt-1"></i>
                <span>Предприятия как имущественные комплексы</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-chart-line text-primary mr-3 mt-1"></i>
                <span>Акции и доли в уставных капиталах</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-file-invoice-dollar text-primary mr-3 mt-1"></i>
                <span>Дебиторская задолженность</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-lightbulb text-primary mr-3 mt-1"></i>
                <span>Нематериальные активы (бренды, патенты)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Why You Need a Valuation Report */}
        <div
          className="bg-white rounded-3xl p-12 shadow-xl border border-border"
          data-testid="valuation-benefits"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-8">
                Для чего нужен отчет об оценке?
              </h3>
              <div className="space-y-6">
                <div
                  className="flex items-start space-x-4"
                  data-testid="benefit-court"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-gavel text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Для суда</h4>
                    <p className="text-muted-foreground">
                      При разделе имущества, возмещении ущерба, спорах о
                      стоимости. Отчет является официальным доказательством.
                    </p>
                  </div>
                </div>
                <div
                  className="flex items-start space-x-4"
                  data-testid="benefit-notary"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-stamp text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">
                      Для нотариуса и наследства
                    </h4>
                    <p className="text-muted-foreground">
                      Для исчисления нотариальной пошлины при вступлении в права
                      наследования.
                    </p>
                  </div>
                </div>
                <div
                  className="flex items-start space-x-4"
                  data-testid="benefit-bank"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-university text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Для банка и ипотеки</h4>
                    <p className="text-muted-foreground">
                      Для получения кредита под залог недвижимости или иного
                      имущества.
                    </p>
                  </div>
                </div>
                <div
                  className="flex items-start space-x-4"
                  data-testid="benefit-deals"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-handshake text-white text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Для сделок</h4>
                    <p className="text-muted-foreground">
                      Для обоснования рыночной цены при купле-продаже для обеих
                      сторон.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Профессиональные документы оценки недвижимости"
                className="rounded-2xl shadow-lg w-full h-auto"
                data-testid="img-valuation-report"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
