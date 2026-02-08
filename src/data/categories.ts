import type { Category } from '../types';

export const categories: Category[] = [
  {
    categoryId: 'sety',
    title: 'Коллекции',
    subtitle: '6 категорий',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=300&fit=crop',
  },
  {
    categoryId: 'kurtki',
    title: 'Куртки',
    subtitle: '4 модели',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=260&fit=crop',
  },
  {
    categoryId: 'bryuki',
    title: 'Брюки',
    subtitle: '4 модели',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=260&fit=crop',
  },
  {
    categoryId: 'krossovki',
    title: 'Кроссовки',
    subtitle: '4 модели',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=260&fit=crop',
  },
  {
    categoryId: 'rubashki',
    title: 'Рубашки',
    subtitle: '4 модели',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=260&fit=crop',
  },
  {
    categoryId: 'futbolki',
    title: 'Футболки',
    subtitle: '4 модели',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=260&fit=crop',
  },
];

export const categoryNames: Record<string, string> = {
  kurtki: 'Куртки',
  rubashki: 'Рубашки',
  futbolki: 'Футболки',
  sety: 'Коллекции',
  bryuki: 'Брюки',
  krossovki: 'Кроссовки',
};
