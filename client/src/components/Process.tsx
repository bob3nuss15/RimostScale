export default function Process() {
  return (
    <section
      id="process"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
      data-testid="process-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Этапы нашей работы
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Прозрачный и структурированный процесс проведения экспертизы с
            четким соблюдением сроков и требований.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary hidden lg:block"></div>

          <div className="space-y-16">
            {/* Step 1 */}
            <div
              className="grid lg:grid-cols-2 gap-8 items-center"
              data-testid="step-1"
            >
              <div className="lg:text-right">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white font-bold text-lg mb-6">
                    1
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Консультация и заявка
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Бесплатная консультация по телефону или в офисе. Определяем
                    вид необходимой экспертизы, сроки и стоимость работ.
                    Подписываем договор.
                  </p>
                  <div className="text-sm text-primary font-medium">
                    Срок: 1 день
                  </div>
                </div>
              </div>
              <div className="lg:relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
              </div>
            </div>

            {/* Step 2 */}
            <div
              className="grid lg:grid-cols-2 gap-8 items-center"
              data-testid="step-2"
            >
              <div className="lg:relative order-2 lg:order-1">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-accent rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl text-white font-bold text-lg mb-6">
                    2
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Подготовка документов
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Собираем и анализируем необходимую документацию. Изучаем
                    предоставленные материалы, планируем проведение
                    исследований.
                  </p>
                  <div className="text-sm text-accent font-medium">
                    Срок: 1-2 дня
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div
              className="grid lg:grid-cols-2 gap-8 items-center"
              data-testid="step-3"
            >
              <div className="lg:text-right">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-white font-bold text-lg mb-6">
                    3
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Выезд на объект</h3>
                  <p className="text-muted-foreground mb-4">
                    Осмотр объекта экспертизы, проведение измерений,
                    фотофиксация, отбор образцов при необходимости. Выполнение
                    исследований.
                  </p>
                  <div className="text-sm text-green-600 font-medium">
                    Срок: 1-3 дня
                  </div>
                </div>
              </div>
              <div className="lg:relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
              </div>
            </div>

            {/* Step 4 */}
            <div
              className="grid lg:grid-cols-2 gap-8 items-center"
              data-testid="step-4"
            >
              <div className="lg:relative order-2 lg:order-1">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-500 rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl text-white font-bold text-lg mb-6">
                    4
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Анализ и расчеты</h3>
                  <p className="text-muted-foreground mb-4">
                    Обработка собранных данных, проведение расчетов, анализ
                    результатов. Подготовка выводов и рекомендаций.
                  </p>
                  <div className="text-sm text-purple-600 font-medium">
                    Срок: 2-7 дней
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div
              className="grid lg:grid-cols-2 gap-8 items-center"
              data-testid="step-5"
            >
              <div className="lg:text-right">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl text-white font-bold text-lg mb-6">
                    5
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Заключение эксперта
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Оформление экспертного заключения в соответствии с
                    требованиями законодательства. Передача готового документа
                    заказчику.
                  </p>
                  <div className="text-sm text-red-600 font-medium">
                    Срок: 1-2 дня
                  </div>
                </div>
              </div>
              <div className="lg:relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-red-500 rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
