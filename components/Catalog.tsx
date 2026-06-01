import React, { useState } from 'react';
import { Search, Book as BookIcon } from 'lucide-react';
import { catalogData } from '../data/books';

const Catalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredBooks = catalogData.filter((book) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = (book.title && book.title.toLowerCase().includes(term)) || 
                          (book.author && book.author.toLowerCase().includes(term));
    
    // Simplified category mapping for imported books
    let matchesCategory = true;
    if (selectedCategory !== 'All') {
        if (selectedCategory === 'Soviet') matchesCategory = book.category === 'Soviet';
        else if (selectedCategory === 'Antique') matchesCategory = book.category === 'Antique';
        else if (selectedCategory === 'Autograph') matchesCategory = book.category === 'Autograph';
        else matchesCategory = true; 
    }
    
    return matchesSearch && matchesCategory;
  });

  const visibleBooks = filteredBooks.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  return (
    <section id="catalog" className="py-24 bg-brand-paper text-brand-text">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-brand-dark rounded-full mb-6">
            <BookIcon className="text-brand-primary" size={24} />
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-bold text-brand-dark mb-4 uppercase tracking-tight">Каталог</h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Избранные поступления и полный каталог нашего салона.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-12 sticky top-24 z-30">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="relative w-full md:w-1/2">
              <input
                type="text"
                placeholder="Поиск по автору или названию..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary bg-gray-50"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
  
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
              {['All', 'Antique', 'Soviet', 'Autograph'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-sm whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-brand-dark text-brand-primary shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat === 'All' ? 'Все' : cat === 'Antique' ? 'Антиквариат' : cat === 'Soviet' ? 'СССР' : 'Автографы'}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 text-right text-xs text-gray-400">
            Найдено книг: {filteredBooks.length}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleBooks.map((book) => (
            <div key={book.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-brand-primary/30 flex flex-col h-full transform hover:-translate-y-1">
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-surface border-b border-gray-100">
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/400x600/1e293b/C5A572?text=Sputnik+Bukinist';
                  }}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-brand-primary text-brand-dark text-xs font-bold px-2 py-1 shadow-md rounded-sm">
                  {book.year}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-serif text-lg font-bold text-brand-dark leading-tight group-hover:text-brand-primary transition-colors line-clamp-2">{book.title}</h3>
                </div>
                <p className="text-gray-600 font-medium mb-2 text-sm italic">{book.author}</p>
                
                {/* Description / Condition */}
                <div className="text-gray-500 text-xs mb-4 line-clamp-4 leading-relaxed flex-1 bg-gray-50 p-2 rounded">
                    {book.description}
                    {book.condition && (
                        <div className="mt-2 pt-2 border-t border-gray-200 text-brand-dark">
                            <span className="font-bold">Состояние:</span> {book.condition}
                        </div>
                    )}
                </div>
                
                <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-end">
                  <div>
                     <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-0.5">Стоимость</p>
                     <span className="font-bold text-xl text-brand-dark">
                       {new Intl.NumberFormat('ru-RU').format(book.price)} ₽
                     </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visibleBooks.length < filteredBooks.length && (
            <div className="mt-12 text-center">
                <button 
                    onClick={handleLoadMore}
                    className="px-8 py-3 bg-white border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-colors rounded-sm uppercase text-sm font-bold tracking-widest"
                >
                    Показать еще ({filteredBooks.length - visibleBooks.length})
                </button>
            </div>
        )}

        {filteredBooks.length === 0 && (
          <div className="text-center py-24 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            <BookIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg">Книги не найдены.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
              className="mt-4 text-brand-primary hover:underline"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Catalog;