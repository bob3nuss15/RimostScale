import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Handshake, Clock, Gift, Phone, Mail, MapPin } from 'lucide-react';

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните обязательные поля",
        variant: "destructive"
      });
      return;
    }

    // Here would be the actual form submission logic
    toast({
      title: "Спасибо!",
      description: "Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время."
    });

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contacts" className="py-20 bg-gradient-to-r from-navy to-blue-900 text-white" data-testid="contacts-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-blue-100">Связаться с нами</h2>
          
          {/* Premium info card */}
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 glass-effect">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center hover:from-orange-600 hover:to-orange-700 transition-all duration-300 hover:scale-110 cursor-pointer">
                <Handshake className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
              Готовы ответить на ваши вопросы и предоставить профессиональную консультацию
            </p>
            <div className="flex items-center justify-center space-x-8 text-gray-600">
              <div className="flex items-center hover:text-orange-600 transition-colors duration-300 cursor-pointer">
                <Clock className="w-5 h-5 text-orange-500 mr-2" />
                <span className="font-medium">Ответим в течение часа</span>
              </div>
              <div className="flex items-center hover:text-orange-600 transition-colors duration-300 cursor-pointer">
                <Gift className="w-5 h-5 text-orange-500 mr-2" />
                <span className="font-medium">Консультация бесплатно</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8" data-testid="contact-info">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-blue-100">Контактная информация</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 hover:bg-white/5 p-3 rounded-xl transition-all duration-300 cursor-pointer group" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold group-hover:text-orange-300 transition-colors">Телефон</div>
                    <a href="tel:+74951234567" className="text-blue-100 hover:text-white transition-colors">+7 (495) 123-45-67</a>
                  </div>
                </div>
                <div className="flex items-center space-x-4 hover:bg-white/5 p-3 rounded-xl transition-all duration-300 cursor-pointer group" data-testid="contact-email">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold group-hover:text-orange-300 transition-colors">Email</div>
                    <a href="mailto:info@rimost-expert.ru" className="text-blue-100 hover:text-white transition-colors">info@rimost-expert.ru</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4 hover:bg-white/5 p-3 rounded-xl transition-all duration-300 cursor-pointer group" data-testid="contact-address">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold group-hover:text-orange-300 transition-colors">Адрес</div>
                    <div className="text-blue-100">г. Москва, ул. Примерная, д. 1, оф. 100</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 hover:bg-white/5 p-3 rounded-xl transition-all duration-300 cursor-pointer group" data-testid="contact-hours">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold group-hover:text-orange-300 transition-colors">Время работы</div>
                    <div className="text-blue-100">Пн-Пт: 9:00 - 18:00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8" data-testid="contact-form-container">
            <h3 className="text-2xl font-bold mb-6 text-blue-100">Отправить заявку</h3>
            <form className="space-y-6" onSubmit={handleSubmit} data-testid="contact-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Имя *</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                    placeholder="Ваше имя"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Телефон *</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    required 
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                    placeholder="+7 (___) ___-__-__"
                    data-testid="input-phone"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                  placeholder="your@email.com"
                  data-testid="input-email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Тип экспертизы</label>
                <select 
                  name="service" 
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  data-testid="select-service"
                >
                  <option value="">Выберите тип экспертизы</option>
                  <option value="construction">Строительно-техническая</option>
                  <option value="flood">Экспертиза после залива</option>
                  <option value="valuation">Оценочная экспертиза</option>
                  <option value="commodity">Товароведческая</option>
                  <option value="legal">Судебная экспертиза</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сообщение</label>
                <textarea 
                  name="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-500" 
                  placeholder="Опишите ваш вопрос или задачу..."
                  data-testid="textarea-message"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid="button-submit-contact"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl" data-testid="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.371615257803!2d37.6172993!3d55.755826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQ1JzIwLjkiTiAzN8KwMzcnMDIuMyJF!5e0!3m2!1sru!2sru!4v1234567890"
            width="100%" 
            height="400"
            style={{border: 0}}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-96"
            data-testid="google-map"
          />
        </div>
      </div>
    </section>
  );
}
