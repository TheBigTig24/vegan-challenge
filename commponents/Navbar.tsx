import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBookmark, faUser, faPlus } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

export default function Navbar() {
    return (
        <div className="fixed bottom-0 left-0 w-full flex flex-row flex-1 items-center justify-around border-t border-gray-200 bg-white">
            <Link href="/" aria-label="Search" className='flex flex-1 items-center justify-center h-11 w-11 transition-all duration-200 hover:bg-gray-100 my-1'>
                <FontAwesomeIcon icon={faSearch} size='lg'/>
            </Link>
            <Link href="/recipes/create" aria-label="Add" className='flex flex-1  items-center justify-center h-11 w-11 transition-all duration-200 hover:bg-gray-100 my-1'>
                <FontAwesomeIcon icon={faPlus} size='lg' />
            </Link>
            <Link href="" aria-label="Bookmark" className='flex flex-1 items-center justify-center h-11 w-11 transition-all duration-200 hover:bg-gray-100 my-1'>
                <FontAwesomeIcon icon={faBookmark} size='lg'/>
            </Link>
            <Link href="" aria-label="Profile" className='flex flex-1 items-center justify-center h-11 w-11 transition-all duration-200 hover:bg-gray-100 my-1'>
                <FontAwesomeIcon icon={faUser} size='lg'/>
            </Link>
        </div>
    )
};