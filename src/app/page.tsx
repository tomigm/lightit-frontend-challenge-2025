import Pagination from "@/components/pagination";
import { TableSkeleton } from "@/components/skeletons";
import Table from "@/components/table";
import { fetchFilteredUsers } from "@/lib/data";
import { Suspense } from "react";

export default async function Page(props: {
  searchParams?: Promise<{
    q?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
    page?: string 
  }>;
}) {
  const searchParams = await props.searchParams;
  const q = searchParams?.q || '';
  const sortBy = searchParams?.sortBy || '';
  const order = searchParams?.order || undefined;
  const page = searchParams?.page || '1';

  const users = await fetchFilteredUsers(page, { query: q, sortBy: sortBy, order: order,  }) || [];
  
  return (
    
      <main className="pt-30 px-6 md:px-24  bg-light-background dark:bg-dark-background">
        
        <div className="px-8 flex flex-col gap-4">
          

          <Suspense fallback={<TableSkeleton/>}>
            <Table totalPages={users.totalPages} data={users.users}></Table>           
          </Suspense>
        </div>
        
      </main>

  );
} 
