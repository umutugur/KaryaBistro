import { create } from 'zustand';
type Fav = { ids:string[]; toggle:(id:string)=>void; isFav:(id:string)=>boolean };
export const useFavorites = create<Fav>((set,get)=>({
  ids:[],
  toggle:(id)=>set(s=>({ ids: s.ids.includes(id) ? s.ids.filter(x=>x!==id) : [...s.ids,id] })),
  isFav:(id)=>get().ids.includes(id),
}));
