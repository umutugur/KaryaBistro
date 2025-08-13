import { api } from './client';

export type Category = { id:string; name:string; sort:number };
export type ItemOption = { key:string; label:string; priceDiff:number };
export type MenuItem = {
  id:string; name:string; desc?:string; price:number; imageUrl?:string; categoryId:string; options?:ItemOption[];
};

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await api.get('/menu/categories');
  return data;
}
export async function fetchItemsByCategory(categoryId: string): Promise<MenuItem[]> {
  const { data } = await api.get('/menu/items', { params:{ categoryId } });
  return data;
}
