
export type Product = {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  image: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Шахматы детские «Старт»',
    subtitle: 'Лёгкие фигуры, доска 30 см',
    price: 1490,
    image: 'https://images.unsplash.com/photo-1546549036-7c1e0ae1f67a?q=80&w=1200&auto=format&fit=crop',
    description: 'Идеально для первых шагов. Прочные фигуры, складная доска.'
  },
  {
    id: 'p2',
    title: 'Шахматы классические «Премиум»',
    subtitle: 'Доска 40 см, фигуры weighted',
    price: 5490,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
    description: 'Турнирный формат, утяжелённые фигуры, бархатная подложка.'
  },
  {
    id: 'p3',
    title: 'Настольная игра «Стратегия 4»',
    subtitle: 'Семейная логическая',
    price: 1990,
    image: 'https://images.unsplash.com/photo-1605281676920-931b34b2849a?q=80&w=1200&auto=format&fit=crop',
    description: 'Быстрая, увлекательная, развивает тактическое мышление.'
  }
];
