export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-12" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div data-testid="footer-company">
            <h3 className="text-gray-100 text-lg font-bold mb-4">ООО «РИМОСТ»</h3>
            <p className="mb-4">Профессиональная экспертная организация с многолетним опытом работы.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-telegram">
                <i className="fab fa-telegram-plane"></i>
              </a>
            </div>
          </div>
          <div data-testid="footer-services">
            <h4 className="text-gray-100 font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-construction"
                >
                  Строительно-техническая экспертиза
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-flood"
                >
                  Экспертиза после залива
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('valuation')} 
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-valuation"
                >
                  Оценка недвижимости
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-commodity"
                >
                  Товароведческая экспертиза
                </button>
              </li>
            </ul>
          </div>
          <div data-testid="footer-company-links">
            <h4 className="text-gray-100 font-semibold mb-4">Компания</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-about"
                >
                  О нас
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('process')} 
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-process"
                >
                  Этапы работы
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contacts')} 
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-contacts"
                >
                  Контакты
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="footer-link-licenses">Лицензии</a>
              </li>
            </ul>
          </div>
          <div data-testid="footer-contacts">
            <h4 className="text-gray-100 font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2">
              <li>
                <i className="fas fa-phone mr-2"></i>
                <a href="tel:+74951234567" className="hover:text-white transition-colors" data-testid="footer-phone">+7 (495) 123-45-67</a>
              </li>
              <li>
                <i className="fas fa-envelope mr-2"></i>
                <a href="mailto:info@rimost-expert.ru" className="hover:text-white transition-colors" data-testid="footer-email">info@rimost-expert.ru</a>
              </li>
              <li>
                <i className="fas fa-map-marker-alt mr-2"></i>
                <span data-testid="footer-address">г. Москва, ул. Примерная, д. 1</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center" data-testid="footer-copyright">
          <p>&copy; 2024 ООО «РИМОСТ». Все права защищены.</p>
          <p className="text-sm mt-2">ИНН: 1234567890 | ОГРН: 1234567890123</p>
        </div>
      </div>
    </footer>
  );
}
