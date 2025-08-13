import { api } from './client';
export type Campaign = { id:string; title:string; imageUrl:string; body?:string };
export async function fetchCampaigns(): Promise<Campaign[]> {
  const { data } = await api.get('/campaigns');
  return data;
}
