import SearchInput from "@/components/searchinput";
import { TableSkeleton } from "@/components/skeletons";
import Table from "@/components/table";
import { SelectSort, OrderToggle, TableSort } from "@/components/tableSort";
import { fetchFilteredUsers } from "@/lib/data";
import Image from "next/image";
import { Suspense } from "react";

export default async function Page(props: {
  searchParams?: Promise<{
    q?: string;
    sortBy?: string;
    order?: 'asc' | 'desc'
  }>;
}) {
  const searchParams = await props.searchParams;
  const q = searchParams?.q || '';
  const sortBy = searchParams?.sortBy || '';
  const order = searchParams?.order || undefined;

  const users = await fetchFilteredUsers(1, { query: q, sortBy: sortBy, order: order }) || [];

  
 
  return (
    
      <main className="pt-30 px-6 md:px-24  bg-light-background dark:bg-dark-background">
        <div className="px-8 flex flex-col gap-4">

          <Suspense fallback={<TableSkeleton/>}>
            <Table data={users}></Table>
          </Suspense>
        </div>
        
      </main>

  );
}
