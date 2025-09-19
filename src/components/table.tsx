'use client'

import { useRouter } from 'next/navigation'
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";
import Button from './button';
import Image from 'next/image'
import { User } from '@/types/users';
import ImageFallback from './imageFallback';

interface ITable {
    data: User[]
}

const Table = ({data}: ITable) =>{
    
      const router = useRouter();

    return (
    <div className="relative overflow-x-auto">
    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-dark-elements dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3">
                   Avatar
                </th>
                <th scope="col" className="px-6 py-3">
                    Name
                </th>
                <th scope="col" className="px-6 py-3">
                    Website
                </th>
                <th scope="col" className="px-6 py-3">
                    Created
                </th>
                <th scope="col" className="px-6 py-3">
                    Edit
                </th>
            </tr>
        </thead>
        <tbody>
            
            <tr className="bg-white border-b dark:bg-dark-background  border-gray-200 dark:border-dark-borders">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    
                    <Image 
                        src={'/user-avatar.webp'} 
                        width={40}
                        height={40}
                        alt={''}
                        className='rounded-sm'
                   />
                   
                </th>
                <td className="px-6 py-4">
                    Silver
                </td>
                <td className="px-6 py-4">
                    Laptop
                </td>
                <td className="px-6 py-4">
                    $2999
                </td>
                <td className="px-6 py-4">
                    <Button label="Edit" icon={<FiEdit2/>} />
                </td>
            </tr>
            
        </tbody>
    </table>
</div>
);
}

export default Table;
