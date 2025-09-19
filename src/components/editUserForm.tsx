'use client'

import { updateUser } from "@/lib/actions";
import Button from "./button";
import Link from "next/link";
import { useState } from "react";
import {useRouter} from "next/navigation";
import { User } from "@/types/users";
type formStatus = {
  error: boolean;
  message: string;
};

export default function Form({user}: {user: User}) {
  const [formStatus, setFormStatus] = useState<formStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
 async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    setIsLoading(true);
    setFormStatus(null);
    setIsLoading(true);
     e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatePatientWithId = updateUser.bind(null, user.id);

    const patient = await updatePatientWithId(formData)

    setIsLoading(false);
    setFormStatus(patient);
    if (!patient.error) {
        
      alert(patient.message);

      router.push(`/`);
    } else {
      alert(patient.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex justify-center">
      <div className="w-3xl max-w-3xl">
      <div >
        {/* Patient Name */}
        <div className="mb-4">
          <label htmlFor="name" className=" text-light-text mb-2 block text-sm font-medium">
            Patient Name
          </label>          
            <input
            id="name"
            name="name"
            minLength={3}
            maxLength={20}
            required
            className="shadow-input py-4 px-5 w-full rounded-sm dark:text-white text-light-text bg-white dark:bg-dark-elements placeholder:text-light-input"
            placeholder="John Doe"
            defaultValue={user.name}
            >
            </input>       
        </div>

        {/* Patient Avatar */}
        <div className="mb-4">
          <label htmlFor="avatar" className=" text-light-text mb-2 block text-sm font-medium">
            Avatar
          </label> 
              <input
                required
                defaultValue={user.avatar}
                id="avatar"
                name="avatar"
                type="url"
                className="shadow-input py-4 px-5 w-full rounded-sm dark:text-white text-light-text bg-white dark:bg-dark-elements placeholder:text-light-input"
                placeholder="Type the URL of your avatar. Ex: https://ui-avatars.com/api/?name=John+Doe"
            >
            </input>    
        </div>

        {/* Patient Description */}
        <div className="mb-4">
            <label htmlFor="description" className="text-light-text mb-2 block text-sm font-medium">
                Patient Description
            </label> 
            <textarea 
            required
            rows={5}
            defaultValue={user.description}
            cols={33}   
            minLength={5}             
            id="description"
            name="description"
            className="shadow-input py-4 px-5 w-full rounded-sm dark:text-white text-light-text bg-white dark:bg-dark-elements placeholder:text-light-input"

            />       
        </div>

        {/* Patient Website */}
        <div className="mb-4">
          <label htmlFor="website" className="text-light-text mb-2 block text-sm font-medium">
            Patient Website
          </label>          
            <input
            defaultValue={user.website}
            required
            id="website"
            name="website"
            type="url"
            className="shadow-input py-4 px-5 w-full rounded-sm dark:text-white text-light-text bg-white dark:bg-dark-elements placeholder:text-light-input"
            placeholder="https://website.com"
            >
            </input>       
        </div>
        
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/"
        >
           <Button variant="secondary" label={"Cancel"}></Button>
        </Link>
        <Button type="submit" variant="primary" label={"Create Patient"}></Button>
      </div>
      </div>
    </form>
  );
}
