import { Book } from '../types';

export const catalogData: Book[] = [
  {
    id: '1',
    title: 'Евгений Онегин',
    author: 'А.С. Пушкин',
    year: '1837',
    price: 1200000,
    description: 'Прижизненное издание, последнее, выпущенное при жизни поэта. Владельческий переплет эпохи, хорошая сохранность. Редкость.',
    coverUrl: 'https://picsum.photos/seed/pushkin/400/600',
    category: 'Antique'
  },
  {
    id: '2',
    title: 'Мертвые души',
    author: 'Н.В. Гоголь',
    year: '1842',
    price: 850000,
    description: 'Первое издание поэмы. Экземпляр в цельнокожаном переплете с золотым тиснением. Полный комплект.',
    coverUrl: 'https://picsum.photos/seed/gogol/400/600',
    category: 'Antique'
  },
  {
    id: '3',
    title: 'Вечер',
    author: 'Анна Ахматова',
    year: '1912',
    price: 150000,
    description: 'Дебютный сборник стихов. Издательство "Цех поэтов". Ограниченный тираж 300 экз.',
    coverUrl: 'https://picsum.photos/seed/akhmatova/400/600',
    category: 'Antique'
  },
  {
    id: '4',
    title: 'Архитектура Московского Метро',
    author: 'Коллектив авторов',
    year: '1936',
    price: 45000,
    description: 'Богато иллюстрированный альбом, посвященный первой очереди метро. Парадная книга эпохи сталинского ампира.',
    coverUrl: 'https://picsum.photos/seed/metro/400/600',
    category: 'Soviet'
  },
  {
    id: '5',
    title: 'Русский Авангард',
    author: 'Н. Харджиев',
    year: '1978',
    price: 12000,
    description: 'Фундаментальное исследование с редкими репродукциями Малевича, Татлина, Лисицкого.',
    coverUrl: 'https://picsum.photos/seed/avantgarde/400/600',
    category: 'Art'
  },
  {
    id: '6',
    title: 'Письмо к издателю',
    author: 'И.А. Бродский',
    year: '1970',
    price: 300000,
    description: 'Машинопись с собственноручной подписью автора. Уникальный документ эпохи эмиграции.',
    coverUrl: 'https://picsum.photos/seed/brodsky/400/600',
    category: 'Autograph'
  }
];