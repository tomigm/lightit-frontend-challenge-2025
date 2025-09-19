'use client'

import { useRouter } from 'next/navigation'
import { FiEdit2 } from "react-icons/fi";
import Button from './button';
import { User } from '@/types/users';
import ImageFallback from './imageFallback';
import dayjs from 'dayjs';

const HEADERS = ['Avatar', 'Name', 'Website', 'Created', 'Edit']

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
                {HEADERS.map((r, i) => (
                <th key={i} scope="col" className="px-6 py-3">
                    {r}
                </th>
                ))}
            </tr>
        </thead>
        <tbody>
            
            
                {data.map((r) => (
                 <tr key={r.id} className="bg-white border-b dark:bg-dark-background  border-gray-200 dark:border-dark-borders">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    
                    <ImageFallback
                        src={r.avatar ?? '/user-avatar.webp'} 
                        width={40}
                        height={40}
                        alt={''}
                        className='rounded-sm aspect-square'
                        unoptimized
                   />
                   
                </th>
                <td className="px-6 py-4">
                    {r.name}
                </td>
                <td className="px-6 py-4">
                     {r.website ? 
                     <a className="text-primary after:content-['_↗']" href={r.website} rel="noopener noreferrer" target="_blank" >Visit Site</a> 
                     :
                     <a className="text-light-text dark:text-dark-elements"> ― </a>
                     }
                     
                </td>
                <td className="px-6 py-4">
                    {dayjs(r.createdAt).format('YYYY-MM-DD')}
                </td>
                <td className="px-6 py-4">
                    <Button label="Edit" icon={<FiEdit2/>} />
                </td>
            </tr>
            ))}
           
            
        </tbody>
    </table>
</div>
);
}

export default Table;
