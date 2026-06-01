import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative pt-20 pb-10 bg-brand-paper border-t border-brand-primary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-4xl font-bold text-brand-dark mb-8">Контакты</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-full text-brand-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">Адрес</h4>
                  <p className="text-gray-600">Москва, Ленинский проспект, 32</p>
                  <p className="text-sm text-gray-500 mt-1">Вход с проспекта, историческая вывеска.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-full text-brand-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">Телефон</h4>
                  <a href="tel:+74951234567" className="text-gray-600 hover:text-brand-primary transition-colors">+7 (495) 952-XX-XX</a>
                  <p className="text-xs text-gray-500">Звоните для оценки книг</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-full text-brand-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">Режим работы</h4>
                  <p className="text-gray-600">Пн-Сб: 11:00 — 20:00</p>
                  <p className="text-gray-600">Вс: 11:00 — 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-full text-brand-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">Почта</h4>
                  <a href="mailto:info@bs-sputnik.ru" className="text-gray-600 hover:text-brand-primary transition-colors">info@bs-sputnik.ru</a>
                </div>
              </div>
            </div>
          </div>

          {/* Styled Map Placeholder (Avoid real map API complexity for demo) */}
          <div className="h-[400px] bg-gray-200 rounded-sm overflow-hidden relative shadow-lg group">
            <img 
              src="https://picsum.photos/seed/map_moscow/800/600" 
              alt="Map Location Placeholder" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-brand-primary/10 flex items-center justify-center">
              <a 
                href="https://yandex.ru/maps/-/CDQniK1~" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white px-6 py-3 rounded-sm shadow-xl font-bold text-brand-dark hover:bg-brand-primary hover:text-white transition-colors flex items-center gap-2"
              >
                <MapPin size={18} />
                Открыть на карте
              </a>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Спутник Букинист. Все права защищены.
          </div>
          <div className="flex gap-6">
             <a href="#" className="text-gray-500 hover:text-brand-primary text-sm">Политика конфиденциальности</a>
             <a href="#" className="text-gray-500 hover:text-brand-primary text-sm">Gagarinsquare</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;