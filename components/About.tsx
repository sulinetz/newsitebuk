import React from 'react';
import { Star, Library, Gavel } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-paper">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <div className="flex items-center gap-2 text-brand-primary mb-4">
              <Star size={16} fill="currentColor" />
              <span className="uppercase tracking-widest font-bold text-xs">О Нас</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-dark mb-6 font-bold">
              Больше, чем просто <br /> книжный магазин
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                «Спутник Букинист» — это культурная точка притяжения на карте Москвы. Расположенные в историческом здании на Ленинском проспекте, мы продолжаем традиции классической букинистики.
              </p>
              <p>
                Мы не только продаем книги, но и ценим их историю. В наших стенах находится аукционный дом <span className="font-bold text-brand-primary">Gagarinsquare</span>, где проходят торги за уникальные экземпляры, автографы великих писателей и редкие документы эпохи.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 border border-brand-primary/20 rounded-sm bg-white hover:shadow-lg transition-shadow">
                <Library className="text-brand-primary mb-3" size={32} />
                <h3 className="font-serif text-xl font-bold mb-2 text-brand-dark">Коллекция</h3>
                <p className="text-sm text-gray-600">Тысячи томов: от антикварных фолиантов до советской классики и искусства.</p>
              </div>
              <div className="p-6 border border-brand-primary/20 rounded-sm bg-white hover:shadow-lg transition-shadow">
                <Gavel className="text-brand-primary mb-3" size={32} />
                <h3 className="font-serif text-xl font-bold mb-2 text-brand-dark">Аукционы</h3>
                <p className="text-sm text-gray-600">Регулярные торги через платформу Gagarinsquare. Экспертиза и оценка.</p>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/seed/bookshelf/600/800" 
                alt="Bookshelves" 
                className="rounded-sm shadow-xl w-full h-full object-cover mt-12"
              />
              <img 
                src="https://picsum.photos/seed/auction_hammer/600/800" 
                alt="Auction gavel" 
                className="rounded-sm shadow-xl w-full h-full object-cover mb-12"
              />
            </div>
            {/* Decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-primary rounded-full flex items-center justify-center text-brand-paper text-center p-4 font-serif font-bold shadow-2xl border-4 border-brand-paper z-10">
              Est. <br/> 20XX
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;