import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';
import BottomFooter from '../components/BottomFooter';
import GiftCardBanner from '../components/GiftCardBanner';

// Import images
import blondeRoastImg from '../assets/Hot Coffee/Blonde Roast - Starbucks® Christmas Blonde.jpg';
import mediumRoastImg from '../assets/Hot Coffee/Medium Roast - Pike Place® Roast.jpg';
import darkRoastImg from '../assets/Hot Coffee/Dark Roast - Starbucks® Christmas Blend.jpg';
import caffeVeronaImg from '../assets/Hot Coffee/Caffè Americano.jpg'; // Substituting for missing Verona image
import caffeMistoImg from '../assets/Hot Coffee/Caffè Misto.jpg';
import caffeAmericanoImg from '../assets/Hot Coffee/Caffè Americano.jpg';
import caffeLatteImg from '../assets/Hot Coffee/Caffè Latte.jpg';
import eggnogLatteImg from '../assets/Hot Coffee/Eggnog Latte.jpg';
import sugarCookieLatteImg from '../assets/Hot Coffee/Sugar Cookie Latte.jpg';
import caramelBruleeLatteImg from '../assets/Hot Coffee/Caramel Brulée Latte.jpg';
import gingerbreadLatteImg from '../assets/Hot Coffee/Gingerbread Latte.jpg';
import pumpkinSpiceLatteImg from '../assets/Hot Coffee/Pumpkin Spice Latte.jpg';
import pecanCrunchOatmilkLatteImg from '../assets/Hot Coffee/Pecan Crunch Oatmilk Latte.jpg';
import vanillaProteinLatteImg from '../assets/Hot Coffee/Vanilla Protein Latte.jpg';
import cinnamonDolceLatteImg from '../assets/Hot Coffee/Cinnamon Dolce Latte.jpg';
import blondeVanillaLatteImg from '../assets/Hot Coffee/Starbucks® Blonde Vanilla Latte.jpg';
import cappuccinoImg from '../assets/Hot Coffee/Cappuccino.jpg';
import caffeMochaImg from '../assets/Hot Coffee/Caffè Mocha.jpg';
import peppermintMochaImg from '../assets/Hot Coffee/Peppermint Mocha.jpg';
import peppermintWhiteMochaImg from '../assets/Hot Coffee/Peppermint White Chocolate Mocha.jpg';
import whiteChocolateMochaImg from '../assets/Hot Coffee/White Chocolate Mocha.jpg';
import espressoMacchiatoImg from '../assets/Hot Coffee/Espresso Macchiato.jpg';
import caramelMacchiatoImg from '../assets/Hot Coffee/Caramel Macchiato.jpg';
import flatWhiteImg from '../assets/Hot Coffee/Flat White.jpg';
import cortadoImg from '../assets/Hot Coffee/Cortado.jpg';
import pecanOatmilkCortadoImg from '../assets/Hot Coffee/Pecan Oatmilk Cortado.jpg';
import brownSugarOatmilkCortadoImg from '../assets/Hot Coffee/Brown Sugar Oatmilk Cortado.jpg';
import espressoImg from '../assets/Hot Coffee/Espresso.jpg';
import espressoConPannaImg from '../assets/Hot Coffee/Espresso Con Panna.jpg';
import coffeeTravelerImg from '../assets/Hot Coffee/Coffee Traveler – Pike Place® Roast.jpg';

const CoffeeItem = ({ image, title }) => (
    <div className="flex flex-col items-center text-center group cursor-pointer">
        <div className="w-40 h-40 rounded-full bg-[#1e3932] flex items-center justify-center overflow-hidden mb-4 transition-transform group-hover:scale-105">
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <h3 className="text-xl font-medium text-gray-900 leading-tight max-w-[200px]">{title}</h3>
    </div>
);

const HotCoffee = () => {
    const brewedCoffees = [
        { title: "Blonde Roast - Starbucks® Christmas Blonde", image: blondeRoastImg },
        { title: "Medium Roast - Pike Place® Roast", image: mediumRoastImg },
        { title: "Dark Roast - Starbucks® Christmas Blend", image: darkRoastImg },
        { title: "Dark Roast - Caffè Verona®", image: caffeVeronaImg },
        { title: "Decaf Roast - Pike Place® Roast", image: mediumRoastImg }, // Reusing Medium Roast image
        { title: "Caffè Misto", image: caffeMistoImg }
    ];

    const americanos = [
        { title: "Caffè Americano", image: caffeAmericanoImg }
    ];

    const lattes = [
        { title: "Caffè Latte", image: caffeLatteImg },
        { title: "Eggnog Latte", image: eggnogLatteImg },
        { title: "Sugar Cookie Latte", image: sugarCookieLatteImg },
        { title: "Caramel Brulée Latte", image: caramelBruleeLatteImg },
        { title: "Gingerbread Latte", image: gingerbreadLatteImg },
        { title: "Sugar Cookie Breve", image: sugarCookieLatteImg }, // Reusing Sugar Cookie Latte image
        { title: "Pumpkin Spice Latte", image: pumpkinSpiceLatteImg },
        { title: "Pecan Crunch Oatmilk Latte", image: pecanCrunchOatmilkLatteImg },
        { title: "Vanilla Protein Latte", image: vanillaProteinLatteImg },
        { title: "Sugar-Free Vanilla Protein Latte", image: vanillaProteinLatteImg }, // Reusing Vanilla Protein Latte image
        { title: "Cinnamon Dolce Latte", image: cinnamonDolceLatteImg },
        { title: "Starbucks® Blonde Vanilla Latte", image: blondeVanillaLatteImg }
    ];

    const cappuccinos = [
        { title: "Cappuccino", image: cappuccinoImg }
    ];

    const mochas = [
        { title: "Caffè Mocha", image: caffeMochaImg },
        { title: "Peppermint Mocha", image: peppermintMochaImg },
        { title: "Peppermint White Chocolate Mocha", image: peppermintWhiteMochaImg },
        { title: "White Chocolate Mocha", image: whiteChocolateMochaImg }
    ];

    const macchiatos = [
        { title: "Espresso Macchiato", image: espressoMacchiatoImg },
        { title: "Caramel Macchiato", image: caramelMacchiatoImg }
    ];

    const flatWhites = [
        { title: "Flat White", image: flatWhiteImg }
    ];

    const cortados = [
        { title: "Cortado", image: cortadoImg },
        { title: "Pecan Oatmilk Cortado", image: pecanOatmilkCortadoImg },
        { title: "Brown Sugar Oatmilk Cortado", image: brownSugarOatmilkCortadoImg }
    ];

    const espressos = [
        { title: "Espresso", image: espressoImg },
        { title: "Espresso Con Panna", image: espressoConPannaImg }
    ];

    const travelers = [
        { title: "Coffee Traveler - Pike Place® Roast", image: coffeeTravelerImg },
        { title: "Coffee Traveler - Decaf Pike Place® Roast", image: coffeeTravelerImg }
    ];

    return (
        <div className="min-h-screen bg-white">
            <Header />

            <div className="container mx-auto px-8 py-8">
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-8 font-medium">
                    <Link to="/menu" className="hover:underline">Menu</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-900 font-bold">Hot Coffee</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-12">Hot Coffee</h1>

                {/* Section: Brewed Coffee */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Brewed Coffee</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {brewedCoffees.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Americano */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Americano</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {americanos.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Latte */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Latte</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {lattes.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Cappuccino */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Cappuccino</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {cappuccinos.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Mocha */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Mocha</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {mochas.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Macchiato */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Macchiato</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {macchiatos.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Flat White */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Flat White</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {flatWhites.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Cortado */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Cortado</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {cortados.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Espresso Shot */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Espresso Shot</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {espressos.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>

                {/* Section: Coffee Traveler */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Coffee Traveler</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        {travelers.map((item, index) => (
                            <CoffeeItem key={index} title={item.title} image={item.image} />
                        ))}
                    </div>
                </div>
            </div>

            <GiftCardBanner />
            <FooterNav />
            <BottomFooter />
        </div >
    );
};

export default HotCoffee;
