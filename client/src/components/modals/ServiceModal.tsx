interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType?: string;
}

const serviceData = {
  construction: {
    title: "Строительно-техническая экспертиза",
    description: "Комплексная экспертиза строительных объектов, качества работ и материалов",
    details: [
      "Экспертиза качества строительных работ и материалов",
      "Оценка технического состояния зданий и сооружений",
      "Проверка соответствия проектной документации",
      "Анализ соблюдения строительных норм и правил",
      "Определение причин дефектов и повреждений",
      "Расчет стоимости восстановительных работ"
    ],
    price: "от 15 000 ₽",
    duration: "5-15 дней",
    documents: [
      "Правоустанавливающие документы",
      "Проектная документация",
      "Акты освидетельствования скрытых работ",
      "Исполнительная документация"
    ]
  },
  flood: {
    title: "Экспертиза после залива",
    description: "Определение причин затопления, оценка ущерба и установление виновных лиц",
    details: [
      "Установление причин и источников затопления",
      "Определение виновных лиц",
      "Оценка размера материального ущерба",
      "Расчет стоимости восстановительных работ",
      "Анализ состояния инженерных систем",
      "Фотофиксация повреждений"
    ],
    price: "от 8 000 ₽",
    duration: "3-7 дней",
    documents: [
      "Документы о факте затопления",
      "Технический паспорт помещения",
      "Фотоматериалы повреждений",
      "Справки управляющих организаций"
    ]
  },
  residential: {
    title: "Признание дома жилым",
    description: "Экспертиза пригодности строения для постоянного проживания",
    details: [
      "Оценка соответствия санитарным нормам",
      "Проверка инженерных коммуникаций",
      "Анализ планировочных решений",
      "Оценка прочности конструкций",
      "Проверка соблюдения противопожарных требований",
      "Подготовка заключения для суда"
    ],
    price: "от 12 000 ₽",
    duration: "7-10 дней",
    documents: [
      "Правоустанавливающие документы",
      "Технический план строения",
      "Справка о регистрации права собственности",
      "Документы БТИ"
    ]
  },
  commodity: {
    title: "Товароведческая экспертиза",
    description: "Анализ качества товаров и установление соответствия стандартам",
    details: [
      "Определение качества товаров и продукции",
      "Установление соответствия стандартам ГОСТ и ТУ",
      "Выявление причин возникновения дефектов",
      "Определение размера ущерба",
      "Анализ потребительских свойств",
      "Оценка возможности устранения недостатков"
    ],
    price: "от 15 000 ₽",
    duration: "7-10 дней",
    documents: [
      "Документы на товар",
      "Гарантийные обязательства",
      "Товарные и кассовые чеки",
      "Претензии и переписка"
    ]
  },
  valuation: {
    title: "Оценочная экспертиза",
    description: "Профессиональная оценка имущества для различных целей",
    details: [
      "Оценка рыночной стоимости имущества",
      "Определение ликвидационной стоимости",
      "Оценка для целей залога",
      "Страховая оценка имущества",
      "Оценка для нотариальных действий",
      "Судебная оценочная экспертиза"
    ],
    price: "от 10 000 ₽",
    duration: "5-14 дней",
    documents: [
      "Правоустанавливающие документы",
      "Технические характеристики",
      "Документы об обременениях",
      "Справки о состоянии объекта"
    ]
  },
  legal: {
    title: "Судебная экспертиза",
    description: "Экспертиза по определению суда или ходатайству сторон",
    details: [
      "Экспертиза по определению суда",
      "Рецензирование заключений экспертов",
      "Участие в судебных заседаниях",
      "Разъяснение выводов экспертизы",
      "Комплексные экспертизы",
      "Повторные и дополнительные исследования"
    ],
    price: "от 20 000 ₽",
    duration: "по регламенту суда",
    documents: [
      "Определение суда о назначении экспертизы",
      "Материалы дела",
      "Вопросы, поставленные перед экспертом",
      "Объекты исследования"
    ]
  }
};

export default function ServiceModal({ isOpen, onClose, serviceType }: ServiceModalProps) {
  if (!isOpen || !serviceType) return null;

  const service = serviceData[serviceType as keyof typeof serviceData];
  if (!service) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      data-testid="service-modal"
    >
      <div className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-3xl font-bold mb-2">{service.title}</h3>
            <p className="text-xl text-muted-foreground">{service.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
            data-testid="button-close-service-modal"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-bold mb-4">Что включает экспертиза:</h4>
            <ul className="space-y-3">
              {service.details.map((detail, index) => (
                <li key={index} className="flex items-start">
                  <i className="fas fa-check text-green-500 mt-1 mr-3 text-sm flex-shrink-0"></i>
                  <span className="text-sm text-muted-foreground">{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-muted-foreground">Стоимость</div>
                  <div className="text-lg font-bold text-primary">{service.price}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Срок</div>
                  <div className="text-lg font-bold">{service.duration}</div>
                </div>
              </div>
              <button 
                className="w-full bg-gradient-to-r from-primary to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-colors"
                data-testid="button-order-service"
              >
                Заказать экспертизу
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Необходимые документы:</h4>
            <ul className="space-y-3 mb-8">
              {service.documents.map((doc, index) => (
                <li key={index} className="flex items-start">
                  <i className="fas fa-file-alt text-blue-500 mt-1 mr-3 text-sm flex-shrink-0"></i>
                  <span className="text-sm text-muted-foreground">{doc}</span>
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h5 className="font-bold mb-3">Получить консультацию</h5>
              <p className="text-sm text-muted-foreground mb-4">
                Не уверены, какая экспертиза вам нужна? Свяжитесь с нами для бесплатной консультации.
              </p>
              <div className="space-y-2">
                <a href="tel:+74951234567" className="block text-primary font-semibold">
                  <i className="fas fa-phone mr-2"></i>
                  +7 (495) 123-45-67
                </a>
                <a href="mailto:info@rimost-expert.ru" className="block text-primary font-semibold">
                  <i className="fas fa-envelope mr-2"></i>
                  info@rimost-expert.ru
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
