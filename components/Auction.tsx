import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Auction: React.FC = () => {
  return (
    <section id="auction" className="py-24 bg-brand-dark text-white overflow-hidden relative">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 mb-6">
               <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
               <span className="text-brand-primary text-xs font-bold tracking-[0.2em] uppercase">Gagarinsquare Auction</span>
            </div>
            
            <h2 className="font-sans text-4xl md:text-6xl font-black mb-8 leading-tight uppercase">
              Космос <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Антиквариата</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-xl font-light">
              Наш аукционный дом — это площадка, где встречаются редчайшие экземпляры. 
              Специализируемся на книгах, автографах, плакатах и графике. 
              Прозрачность сделок и профессиональная экспертиза.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-10">
               <div>
                  <h4 className="text-brand-primary font-bold text-xl mb-2">1000+</h4>
                  <p className="text-sm text-gray-400">Лотов ежегодно</p>
               </div>
               <div>
                  <h4 className="text-brand-primary font-bold text-xl mb-2">100%</h4>
                  <p className="text-sm text-gray-400">Гарантия подлинности</p>
               </div>
            </div>

            <button className="group px-8 py-4 bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-dark font-bold transition-all rounded-sm flex items-center gap-3 uppercase tracking-widest text-sm">
              Перейти на аукцион
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </button>
          </div>

          <div className="lg:w-1/2 relative perspective-1000">
            {/* Floating Cards Effect */}
            <div className="relative z-20 transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700">
              <img 
                src="https://picsum.photos/seed/rare_manuscript/600/800" 
                alt="Auction Lot" 
                className="rounded-lg shadow-2xl border border-white/10"
              />
              
              {/* Lot Card Overlay */}
              <div className="absolute -bottom-6 -left-6 bg-brand-surface p-6 rounded-lg border border-brand-primary/30 shadow-xl max-w-xs">
                <div className="flex justify-between items-start mb-2">
                   <span className="text-brand-primary text-xs font-bold uppercase">Текущий лот</span>
                   <span className="bg-red-500/20 text-red-400 text-[10px] px-2 py-1 rounded font-bold">LIVE</span>
                </div>
                <p className="font-serif font-bold text-white text-lg leading-tight mb-2">«Путешествие в Арзрум»</p>
                <p className="text-xs text-gray-400 mb-3">А.С. Пушкин, 1836 г.</p>
                <div className="h-px w-full bg-white/10 mb-3"></div>
                <div className="flex justify-between items-center">
                   <span className="text-xs text-gray-500">Ставка:</span>
                   <span className="text-brand-primary font-bold">1 200 000 ₽</span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements behind */}
            <div className="absolute top-10 -right-10 w-full h-full border-2 border-brand-primary/20 rounded-lg -z-10"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-primary/20 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Auction;