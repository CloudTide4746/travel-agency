import React from "react";
import {useLocation} from "react-router";
import {cn} from "~/lib/utils";

interface HeaderProps {
    title: string;
    description: string;
}
想·
function Header({title, description}: HeaderProps) {
    const location = useLocation();
    return (
        <main className="dashboard wrapper gap-2 flex flex-col items-center justify-center">
            <h1 className={'text-amber-400 font-bold'}>{title}</h1>
            {/*location.pathname === '/dashboard' ? 'text-2xl md:text-4xl font-bold' : 'text-xl md:text-2xl font-bold')*/}
            <p className={cn(' text-2xl text-gray-500', location.pathname === '/dashboard' ? 'text-2xl md:text-4xl font-bold' : 'text-xl md:text-2xl font-semibold')}>{description}</p>
        </main>
    );
}

export default Header;
