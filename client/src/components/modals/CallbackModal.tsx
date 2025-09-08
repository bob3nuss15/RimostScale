import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    time: ''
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
        variant: "destructive"
      });
      return;
    }

    // Here would be the actual form submission logic
    toast({
      title: "Спасибо!",
      description: "Мы перезвоним вам в указанное время."
    });

    // Reset form and close modal
    setFormData({ name: '', phone: '', time: '' });
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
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
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Заказать обратный звонок</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            data-testid="button-close-callback-modal"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit} data-testid="callback-form">
          <div>
            <label className="block text-sm font-medium mb-2">Имя *</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name}
              onChange={handleInputChange}
              required 
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-callback-name"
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
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-callback-phone"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Удобное время звонка</label>
            <select 
              name="time" 
              value={formData.time}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="select-callback-time"
            >
              <option value="">Любое время</option>
              <option value="9-12">9:00 - 12:00</option>
              <option value="12-15">12:00 - 15:00</option>
              <option value="15-18">15:00 - 18:00</option>
            </select>
          </div>
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-primary to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-colors"
            data-testid="button-submit-callback"
          >
            Заказать звонок
          </button>
        </form>
      </div>
    </div>
  );
}
