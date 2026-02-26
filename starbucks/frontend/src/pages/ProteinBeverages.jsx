import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';
import BottomFooter from '../components/BottomFooter';

// Import images
import icedVanillaImg from '../assets/menu/iced_vanilla_protein_latte.png';
import icedMatchaImg from '../assets/menu/iced_protein_matcha.png';
import vanillaLatteImg from '../assets/menu/vanilla_protein_latte.png';
import matchaLatteImg from '../assets/menu/protein_matcha.png';
import bananaMatchaImg from '../assets/menu/iced_banana_cream_protein_matcha.png';
import chocolateColdBrewImg from '../assets/menu/chocolate_cream_protein_cold_brew.png';
import vanillaCreamLatteImg from '../assets/menu/iced_vanilla_cream_protein_latte.png';

const DrinkCard = ({ image, title }) => (
    <div className="flex flex-col items-center text-center group cursor-pointer">
        <div className="w-32 h-32 rounded-full bg-[#00704A] flex items-center justify-center overflow-hidden mb-4 transition-transform group-hover:scale-105">
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 leading-tight max-w-[200px]">{title}</h3>
    </div>
);

const ProteinBeverages = () => {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <div className="container mx-auto px-8 py-8">
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-8 font-medium">
                    <Link to="/menu" className="hover:underline">Menu</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-900 font-bold">Protein Beverages</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-12">Protein Beverages</h1>

                {/* Section 1: High Protein Lattes */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">High Protein Lattes</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        <DrinkCard title="Iced Vanilla Protein Latte" image={icedVanillaImg} />
                        <DrinkCard title="Iced Protein Matcha" image={icedMatchaImg} />
                        <DrinkCard title="Vanilla Protein Latte" image={vanillaLatteImg} />
                        <DrinkCard title="Protein Matcha" image={matchaLatteImg} />
                    </div>
                </div>

                {/* Section 2: No Added Sugar Options */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">No Added Sugar Options</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        <DrinkCard title="Iced Sugar-Free Vanilla Protein Latte" image={icedVanillaImg} />
                        <DrinkCard title="Iced Sugar-Free Vanilla Protein Matcha" image={icedMatchaImg} />
                        <DrinkCard title="Sugar-Free Vanilla Protein Latte" image={vanillaLatteImg} />
                        <DrinkCard title="Sugar-Free Vanilla Protein Matcha" image={matchaLatteImg} />
                    </div>
                </div>

                {/* Section 3: Protein Cold Foam Drinks */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">Protein Cold Foam Drinks</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                        <DrinkCard title="Iced Banana Cream Protein Matcha" image={bananaMatchaImg} />
                        <DrinkCard title="Chocolate Cream Protein Cold Brew" image={chocolateColdBrewImg} />
                        <DrinkCard title="Iced Vanilla Cream Protein Latte" image={vanillaCreamLatteImg} />
                    </div>
                </div>
            </div>

            <FooterNav />
            <BottomFooter />
        </div>
    );
};

export default ProteinBeverages;
