'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { User } from '@/types/users';
const BASE_URL = "https://63bedcf7f5cfc0949b634fc8.mockapi.io/users";


const FormSchema = z.object({
    id: z.string(),
    name: z.string(),
    avatar: z.string(),
    description: z.string(),
    website: z.url(),
});
const CreateUser = FormSchema.omit({ id: true });

type formStatus = {
  error: boolean;
  message: string;
};


export async function createUser(formData: FormData): Promise<formStatus>  {
    try {
        // Base64 implementation -- API Wont accept large payloads
        // const avatar = formData.get('avatar');
        // let avatarBase64;
        // if (avatar instanceof Blob) {
        //    const ab = await avatar.arrayBuffer();
        //     const base64 = Buffer.from(ab).toString('base64');
        //     avatarBase64 = `data:${avatar.type};base64,${base64}`;            
        // } else {
        //     console.error('err');
        // }        
       
        const parsedFormData = CreateUser.parse({
            name: formData.get('name'),
            avatar: formData.get('avatar'),
            description: formData.get('description'),
            website: formData.get('website'),
        });       

       const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedFormData),
    });

    if (!res.ok) {
      return {error: true, message: 'There was an error creating the patient, try again please' }
    }

    const newUser = await res.json();
    return {error: false, message: `Patient ${newUser.name} succesfully created!` } 
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {error: true, message: `Validation error: ${error}`} 
        } else {
             return {error: true, message: `An unexpected error occurred: ${error}`}
        }
    }
}

// Use Zod to update the expected types
const UpdateUser = FormSchema.omit({ id: true });

// ...

export async function updateUser(id: string, formData: FormData) {
    
    try {
        const parsedFormData = UpdateUser.parse({
            name: formData.get('name'),
            avatar: formData.get('avatar'),
            description: formData.get('description'),
            website: formData.get('website')
        });


         const res = await fetch(BASE_URL + '/' + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedFormData),
    });

    if (!res.ok) {
      return {error: true, message: 'There was an error creating the patient, try again please' }
    }

    const updatedUser = await res.json();
    return {error: false, message: `Patient ${updatedUser.name} succesfully updated!` } 
    } catch (error) {
        if (error instanceof z.ZodError) {
           return {error: true, message: `Validation error: ${error}`} 
        } else {
            return {error: true, message: `An unexpected error occurred: ${error}`}
        }
    }
}