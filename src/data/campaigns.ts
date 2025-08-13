export type Campaign = {
  id: string;
  title: string;
  body?: string;
  imageUrl: string; // static, fast
};

const B = (id:string) => `https://images.unsplash.com/${id}?w=1200&h=700&q=80&auto=format&fit=crop`;

export const campaigns: Campaign[] = [
  {
    id: 'cmp-summer',
    title: 'Summer Specials',
    body: 'Iced drinks & light bites all season.',
    imageUrl: B('photo-1505250469679-203ad9ced0cb'), // iced drinks
  },
  {
    id: 'cmp-loyalty',
    title: 'Buy 5, Get 1 Free',
    body: 'Collect stars and enjoy a free drink.',
    imageUrl: B('photo-1509042239860-f550ce710b93'), // coffee cups
  },
  {
    id: 'cmp-brunch',
    title: 'Weekend Brunch',
    body: 'Pancakes, fry-ups and more every weekend.',
    imageUrl: B('photo-1587731636093-1ff9c469f6c1'), // pancakes
  },
];
