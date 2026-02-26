import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';
import BottomFooter from '../components/BottomFooter';

// Import images
import caffeVeronaImg from '../assets/Whole Bean/Caffè Verona®.jpg';
import decafPikePlaceImg from '../assets/Whole Bean/Decaf Pike Place Roast.jpg';
import decafSumatraImg from '../assets/Whole Bean/Decaf Sumatra.jpg';
import espressoRoastImg from '../assets/Whole Bean/Espresso Roast.jpg';
import guatemalaAntiguaImg from '../assets/Whole Bean/Guatemala Antigua.jpg';
import italianRoastImg from '../assets/Whole Bean/Italian Roast.jpg';
import komodoDragonImg from '../assets/Whole Bean/Komodo Dragon Blend®.jpg';
import organicYukonImg from '../assets/Whole Bean/Organic Yukon Blend®.jpg';
import pikePlaceImg from '../assets/Whole Bean/Pike Place® Roast.jpg';
import sirensBlendImg from '../assets/Whole Bean/Starbucks Siren’s Blend™.jpg';
import blondeEspressoImg from '../assets/Whole Bean/Starbucks® Blonde Espresso Roast.jpg';
import christmasBlendImg from '../assets/Whole Bean/Starbucks® Christmas Blend.jpg';
import christmasBlondeImg from '../assets/Whole Bean/Starbucks® Christmas Blonde Roast.jpg';
import decafChristmasImg from '../assets/Whole Bean/Starbucks® Decaf Christmas Blend.jpg';
import greenApronImg from '../assets/Whole Bean/Starbucks® Green Apron Blend™.jpg';
import holidayBlendImg from '../assets/Whole Bean/Starbucks® Holiday Blend.jpg';
import sunseraBlendImg from '../assets/Whole Bean/Starbucks® Sunsera Blend.jpg';
import thanksgivingBlendImg from '../assets/Whole Bean/Starbucks® Thanksgiving Blend.jpg';
import sumatraImg from '../assets/Whole Bean/Sumatra.jpg';
import verandaBlendImg from '../assets/Whole Bean/Veranda Blend®.jpg';

const WholeBeanItem = ({ image, title }) => (
    <div className="flex flex-col items-center text-center group cursor-pointer">
        <div className="w-20 h-20 rounded-full bg-[#1e3932] flex items-center justify-center overflow-hidden mb-4 transition-transform group-hover:scale-105">
            <img src={image} alt={title} className="w-full h-full object-contain p-2" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 leading-tight max-w-[200px]">{title}</h3>
    </div>
);

const WholeBean = () => {
    // Blonde Roast
    const blondeRoast = [
        { title: "Starbucks® Christmas Blonde Roast", image: christmasBlondeImg },
        { title: "Starbucks® Sunsera Blend", image: sunseraBlendImg },
        { title: "Starbucks® Green Apron Blend™", image: greenApronImg },
        { title: "Veranda Blend®", image: verandaBlendImg },
        { title: "Starbucks® Blonde Espresso Roast", image: blondeEspressoImg }
    ];

    // Medium Roast
    const mediumRoast = [
        { title: "Pike Place® Roast", image: pikePlaceImg },
        { title: "Guatemala Antigua", image: guatemalaAntiguaImg },
        { title: "Organic Yukon Blend®", image: organicYukonImg },
        { title: "Starbucks Siren’s Blend™", image: sirensBlendImg },
        { title: "Starbucks® Holiday Blend", image: holidayBlendImg }
    ];

    // Dark Roast
    const darkRoast = [
        { title: "Caffè Verona®", image: caffeVeronaImg },
        { title: "Espresso Roast", image: espressoRoastImg },
        { title: "Italian Roast", image: italianRoastImg },
        { title: "Komodo Dragon Blend®", image: komodoDragonImg },
        { title: "Sumatra", image: sumatraImg },
        { title: "Starbucks® Christmas Blend", image: christmasBlendImg },
        { title: "Starbucks® Thanksgiving Blend", image: thanksgivingBlendImg }
    ];

    // Decaf
    const decafCoffees = [
        { title: "Decaf Pike Place® Roast", image: decafPikePlaceImg },
        { title: "Decaf Sumatra", image: decafSumatraImg },
        { title: "Starbucks® Decaf Christmas Blend", image: decafChristmasImg }
    ];

    return (
        <div className="min-h-screen bg-white">
            <Header />

            <div className="container mx-auto px-8 py-8">
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-8 font-medium">
                    <Link to="/menu" className="hover:underline">Menu</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-900 font-bold">Whole Bean</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-12">Whole Bean</h1>

                {/* Section: Blonde Roast */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Blonde Roast</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {blondeRoast.map((item, index) => (
                            <WholeBeanItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Medium Roast */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Medium Roast</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {mediumRoast.map((item, index) => (
                            <WholeBeanItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Dark Roast */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Dark Roast</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {darkRoast.map((item, index) => (
                            <WholeBeanItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Decaf Coffees */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Decaf Coffees</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {decafCoffees.map((item, index) => (
                            <WholeBeanItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>
            </div>

            <FooterNav />
            <BottomFooter />
        </div>
    );
};

export default WholeBean;
