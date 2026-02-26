import React from 'react';
import { Link } from 'react-router-dom';
import StarbucksLogo from './StarbucksLogo';

const Header = () => {
    return (
        <header className="flex items-center justify-between px-8 py-6 bg-white shadow-sm font-sans sticky top-0 z-50">
            <div className="flex items-center gap-12">
                <Link to="/" className="shrink-0">
                    <StarbucksLogo className="w-12 h-12" />
                </Link>
                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/menu" className="text-gray-900 font-bold tracking-widest text-[13px] hover:text-green-700 transition-colors uppercase">
                        Menu
                    </Link>
                    <Link to="/rewards" className="text-gray-900 font-bold tracking-widest text-[13px] hover:text-green-700 transition-colors uppercase">
                        Rewards
                    </Link>
                    <Link to="/gift" className="text-gray-900 font-bold tracking-widest text-[13px] hover:text-green-700 transition-colors uppercase">
                        Gift Cards
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-2 font-semibold text-sm hover:text-green-700 transition-colors hidden md:flex">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-gray-900"
                    >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    Find a store
                </a>
                <div className="flex items-center gap-4">
                    <Link to="/signin" className="rounded-full border border-gray-900 px-4 py-1.5 font-semibold text-sm hover:bg-gray-100 transition-colors">
                        Sign in
                    </Link>
                    <Link to="/account/create" className="rounded-full bg-black text-white border border-black px-4 py-1.5 font-semibold text-sm hover:bg-gray-800 transition-colors">
                        Join now
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
