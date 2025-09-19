import Form from "@/components/editUserForm";
import { fetchSingleUser } from "@/lib/data";

 
export default async function Page(props: { params: Promise<{ id: string }> }) {
   const params = await props.params;
  const id = params.id;
  const user = await fetchSingleUser(id);
 
  return (
    <main className="pt-30 px-6 md:px-24  bg-light-background dark:bg-dark-background">
      <Form user={user}/>
    </main>
  );
}