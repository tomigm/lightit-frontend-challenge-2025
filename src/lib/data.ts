import { User } from "@/types/users";

const ITEMS_PER_PAGE = 20;
const BASE_URL = "https://63bedcf7f5cfc0949b634fc8.mockapi.io/users";


export interface FetchUsersOptions {
  query?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
  pageSize?: number;
}

export async function fetchFilteredUsers(
    currentPage: number, 
    {
        query,  
        pageSize = ITEMS_PER_PAGE, 
        sortBy, 
        order
    }: FetchUsersOptions) {
  const url = new URL(BASE_URL);
  url.searchParams.set("page", String(currentPage));
  url.searchParams.set("limit", String(pageSize));

  if (query && query.trim()) {
    url.searchParams.set("name", query.trim());
  }
   if (sortBy) url.searchParams.set('sortBy', sortBy);
  if (order) url.searchParams.set('order', order); 

  try {
     const res = await fetch(url.toString());
    if (!res.ok) {
      return []
    }


    const users: User[] = await res.json();
    return users  
  } catch (error) {
        console.error('Database Error:', error);

  }
}


export async function fetchSingleUser(
    id: string, 
) {
  const url = new URL(BASE_URL);
  url.searchParams.set("id", String(id));

  if (!id) {
    throw new Error("No id provided");    
  }
   
  try {
     const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error("User don't exist in database");    
    }


    const users: User[] = await res.json();
    return users[0] 
  } catch (error) {
        throw new Error("Error fetching data");  

  }
}



