import { useState, useEffect } from "react";

interface HeaderProps {
  onCallbackClick: () => void;
}

export default function Header({ onCallbackClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'header-blur' : ''
        }`}
        style={{ background: 'hsl(220, 60%, 20%)' }}
        data-testid="header"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="text-white" data-testid="logo">
              <h1 className="text-2xl font-bold mb-1">ООО «РИМОСТ»</h1>
              <p className="text-sm text-gray-300">Экспертная организация</p>
            </div>
            
            {/* Navigation */}
            <nav className="hidden lg:block" data-testid="nav-desktop">
              <ul className="flex space-x-8">
                <li>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="text-gray-200 hover:text-white transition-colors duration-300 relative hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 after:w-0"
                    data-testid="nav-services"
                  >
                    Услуги
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('valuation')}
                    className="text-gray-200 hover:text-white transition-colors duration-300 relative hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 after:w-0"
                    data-testid="nav-valuation"
                  >
                    Оценка
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('about')}
                    className="text-gray-200 hover:text-white transition-colors duration-300 relative hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 after:w-0"
                    data-testid="nav-about"
                  >
                    О нас
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('process')}
                    className="text-gray-200 hover:text-white transition-colors duration-300 relative hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 after:w-0"
                    data-testid="nav-process"
                  >
                    Этапы
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contacts')}
                    className="text-gray-200 hover:text-white transition-colors duration-300 relative hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 after:w-0"
                    data-testid="nav-contacts"
                  >
                    Контакты
                  </button>
                </li>
              </ul>
            </nav>
            
            {/* Header CTA */}
            <div className="hidden lg:flex items-center space-x-4" data-testid="header-cta">
              <a 
                href="tel:+74951234567" 
                className="text-white font-semibold text-lg"
                data-testid="header-phone"
              >
                +7 (495) 123-45-67
              </a>
              <button 
                onClick={onCallbackClick}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 font-medium"
                data-testid="button-callback-header"
              >
                Заказать звонок
              </button>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setIsMobileMenuOpen(true)}
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
          data-testid="mobile-menu-overlay"
        >
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl">
            <div className="p-6">
              <button 
                className="absolute top-6 right-6 text-gray-600"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="button-mobile-menu-close"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
              <nav className="mt-8">
                <ul className="space-y-4">
                  <li>
                    <button 
                      onClick={() => scrollToSection('services')}
                      className="block py-3 text-gray-800 hover:text-blue-600 transition-colors w-full text-left"
                      data-testid="nav-services-mobile"
                    >
                      Услуги
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('valuation')}
                      className="block py-3 text-gray-800 hover:text-blue-600 transition-colors w-full text-left"
                      data-testid="nav-valuation-mobile"
                    >
                      Оценка
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('about')}
                      className="block py-3 text-gray-800 hover:text-blue-600 transition-colors w-full text-left"
                      data-testid="nav-about-mobile"
                    >
                      О нас
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('process')}
                      className="block py-3 text-gray-800 hover:text-blue-600 transition-colors w-full text-left"
                      data-testid="nav-process-mobile"
                    >
                      Этапы
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('contacts')}
                      className="block py-3 text-gray-800 hover:text-blue-600 transition-colors w-full text-left"
                      data-testid="nav-contacts-mobile"
                    >
                      Контакты
                    </button>
                  </li>
                </ul>
                <div className="mt-8">
                  <a 
                    href="tel:+74951234567" 
                    className="block text-xl font-semibold text-gray-800 mb-4"
                    data-testid="phone-mobile"
                  >
                    +7 (495) 123-45-67
                  </a>
                  <button 
                    onClick={() => {
                      onCallbackClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-medium"
                    data-testid="button-callback-mobile"
                  >
                    Заказать звонок
                  </button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
