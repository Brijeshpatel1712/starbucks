import React from 'react';

const Banner = () => {
    return (
        <div className="bg-[#1e3932] text-white py-4 px-8">
            <div className="container mx-auto flex items-center justify-center gap-6">
                <p className="text-lg font-semibold">
                    It's a great day for coffee
                </p>
                <button className="rounded-full border-2 border-white px-6 py-2 font-semibold text-sm hover:bg-white hover:text-[#1e3932] transition-all duration-300">
                    Start an order
                </button>
            </div>
        </div>
    );
};

export default Banner;
