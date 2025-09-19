import { TableSkeleton } from "@/components/skeletons";
import Table from "@/components/table";
import Image from "next/image";
import { Suspense } from "react";

export default async function Home() {

  const res = await fetch(`https://63bedcf7f5cfc0949b634fc8.mockapi.io/users`)
  const users = await res.json()
  console.log(users);
  
  if (!res.ok) {
    return 'There was an error.'
  }
  return (
    
      <main className="pt-24 bg-light-background dark:bg-dark-background">
        
        <Suspense fallback={<TableSkeleton/>}>
          <Table data={users}></Table>
        </Suspense>

        
      </main>

  );
}
