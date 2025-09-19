import { FiAlertCircle, FiEdit2 } from "react-icons/fi";
import Button from './button';
import { User } from '@/types/users';
import ImageFallback from './imageFallback';
import dayjs from 'dayjs';
import SearchInput from "./searchinput";
import { TableSort } from "./tableSort";
import Link from "next/link";
import Pagination from "./pagination";

const HEADERS = ['Avatar', 'Name', 'Website', 'Created', 'Edit']

interface ITable {
    data: User[],
    totalPages: number
}


const Table = ({data, totalPages}: ITable) =>{
    

    return (
    <div>  
        <div className="flex justify-between flex-wrap gap-4">
            <SearchInput className="w-full md:max-w-[280px] "/>     
            <div className="flex gap-4 items-center flex-wrap md:flex-nowrap flex-1 md:flex-0">       
                <TableSort className="flex-1"/>
                <Link href={'/create-user'} className="min-w-full md:min-w-38">
                <Button  className="w-full " variant="primary" label="Create Patient"></Button>
                </Link>
            </div>
        </div>
        <div className="flex pt-8 justify-center">
            <Pagination totalPages={totalPages} ></Pagination>
        </div>
    <div className="relative overflow-x-auto mt-8">
        {data.length > 0 ?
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
        <tbody className="text-light-text dark:text-white">
            
            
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
                     <a className="text-primary  after:content-['_↗']" href={r.website} rel="noopener noreferrer" target="_blank" >Visit Site</a> 
                     :
                     <a className="text-light-text dark:text-white"> ― </a>
                     }
                     
                </td>
                <td className="px-6 py-4">
                    {dayjs(r.createdAt).format('YYYY-MM-DD')}
                </td>
                <td className="px-6 py-4">
                    <Link href={'/' + r.id + '/edit'}>
                        <Button label="Edit" icon={<FiEdit2/>} />
                    </Link>
                </td>
            </tr>
            ))}
           
            
        </tbody>
    </table>
    :
    <div className="text-light-text dark:text-white w-full flex flex-col justify-center items-center gap-4">
        <FiAlertCircle size={24} />
        No data
    </div>
    }
   
</div>
<div className="flex pt-8 justify-center">
    <Pagination totalPages={totalPages} ></Pagination>
</div>
</div>
);
}

export default Table;
