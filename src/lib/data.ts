import { User } from "@/types/users";

const ITEMS_PER_PAGE = 20;
const BASE_URL = "https://63bedcf7f5cfc0949b634fc8.mockapi.io/users";


export interface FetchUsersOptions {
  query?: string;
  sortBy?: string;
  order?: 'asc' | 'desc'
}

export interface FetchUsersResult {
  users: User[];
  totalPages: number;
}
async function getTotalItems(baseUrl: string): Promise<number> {
  const res = await fetch(`${baseUrl}?page=1&limit=1`, {
    headers: { "content-type": "application/json" },
  });

  const header = res.headers.get("X-Total-Count");
  if (header) return parseInt(header, 10);

  const data = await res.json();
  return Array.isArray(data) ? data.length : 0;
}

export async function fetchFilteredUsers(
  currentPage: number,
  { query, sortBy, order }: FetchUsersOptions
): Promise<FetchUsersResult> {
  const base = new URL(BASE_URL);
  if (query?.trim()) base.searchParams.set("name", query.trim());
  if (sortBy) base.searchParams.set("sortBy", sortBy);
  if (order) base.searchParams.set("order", order);

  const url = new URL(base.toString());
  url.searchParams.set("page", String(currentPage));
  url.searchParams.set("limit", String(ITEMS_PER_PAGE));

  try {
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Failed to fetch users");

    const users: User[] = await res.json();
    const totalItems = await getTotalItems(base.toString());
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));

    return { users, totalPages };
  } catch (e) {
    console.error("Database Error:", e);
    return { users: [], totalPages: 1 };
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



export async function fetchPages(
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
