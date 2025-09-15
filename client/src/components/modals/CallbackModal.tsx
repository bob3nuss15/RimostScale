import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    time: "",
  });
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.phone) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните обязательные поля",
        variant: "destructive",
      });
      return;
    }

    // Here would be the actual form submission logic
    toast({
      title: "Спасибо!",
      description: "Мы перезвоним вам в указанное время.",
    });

    // Reset form and close modal
    setFormData({ name: "", phone: "", time: "" });
    onClose();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      data-testid="callback-modal"
    >
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 max-w-2xl w-full shadow-2xl border border-gray-100 dark:border-gray-700 relative transform scale-95 animate-in duration-300 data-[state=open]:scale-100">
        {/* Premium Header with Offer */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl px-6 py-4 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -ml-8 -mb-8"></div>
            <div className="relative">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-8 h-8 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
                <span className="text-2xl font-bold">
                  БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ!
                </span>
              </div>
              <p className="text-black-100">
                Получите профессиональную консультацию эксперта абсолютно
                бесплатно
              </p>
              <div className="mt-3 flex items-center justify-center space-x-4 text-sm">
                <span className="bg-white/20 px-3 py-1 rounded-full">
                  ⏱ Ответим за 15 минут
                </span>
                <span className="bg-white/20 px-3 py-1 rounded-full">
                  📞 Звоним в удобное время
                </span>
              </div>
            </div>
          </div>

          <h3 className="text-3xl font-bold text-black-800 dark:text-gray-100 mb-2">
            Заказать обратный звонок
          </h3>
          <p className="text-gray-600 dark:text-black-300">
            Оставьте заявку и получите детальную консультацию наших экспертов
          </p>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
            data-testid="button-close-callback-modal"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <form
          className="space-y-6"
          onSubmit={handleSubmit}
          data-testid="callback-form"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Ваше имя *
            </label>
            <div className="relative">
              <svg
                className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Введите ваше имя"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-3 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm dark:placeholder-gray-400"
                data-testid="input-callback-name"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Номер телефона *
            </label>
            <div className="relative">
              <svg
                className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="+7 (999) 123-45-67"
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-3 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm dark:placeholder-gray-400"
                data-testid="input-callback-phone"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Удобное время звонка
            </label>
            <div className="relative">
              <svg
                className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <select
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-3 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm appearance-none bg-white"
                data-testid="select-callback-time"
              >
                <option value="">Любое время</option>
                <option value="9-12">Утром (9:00 - 12:00)</option>
                <option value="12-15">Днем (12:00 - 15:00)</option>
                <option value="15-18">Вечером (15:00 - 18:00)</option>
                <option value="18-21">После работы (18:00 - 21:00)</option>
              </select>
              <svg
                className="w-5 h-5 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
            data-testid="button-submit-callback"
          >
            <svg
              className="w-5 h-5 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Получить бесплатную консультацию
          </button>

          {/* Trust indicators */}
          {/* Discount offer */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-4 mb-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <svg
                className="w-6 h-6 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
              <span className="font-bold">СКИДКА 10%</span>
            </div>
            <p className="text-green-100 text-sm">
              На первый заказ экспертизы при заявке сегодня
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
            <div>
              <div className="text-orange-500 text-2xl mb-2">
                <svg
                  className="w-8 h-8 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <div className="font-semibold">100% безопасно</div>
                <div>Ваши данные защищены</div>
              </div>
            </div>
            <div>
              <div className="text-orange-500 text-2xl mb-2">
                <svg
                  className="w-8 h-8 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <div className="font-semibold">Быстро</div>
                <div>Ответим за 15 минут</div>
              </div>
            </div>
            <div>
              <div className="text-orange-500 text-2xl mb-2">
                <svg
                  className="w-8 h-8 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <div className="font-semibold">Профессионально</div>
                <div>Опытные эксперты</div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
