import Form from "@/components/editUserForm";
import { fetchSingleUser } from "@/lib/data";
import { FiAlertCircle } from "react-icons/fi";

 
export default async function Page(props: { params: Promise<{ id: string }> }) {
   const params = await props.params;
  const id = params.id;
  const user = await fetchSingleUser(id);
 
  return (
    <main className="pt-30 px-6 md:px-24  bg-light-background dark:bg-dark-background">
      {user ? 
      <Form user={user}/>
      :
      <div className="text-light-text dark:text-white w-full flex flex-col justify-center items-center gap-4">
              <FiAlertCircle size={24} />
              Error fetching user
          </div>
      }
      
    </main>
  );
}