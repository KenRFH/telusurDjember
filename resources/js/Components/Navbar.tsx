import React, { useEffect, useState } from 'react'
import { Link } from '@inertiajs/react';
import telusurLogo from '../../assets/telusur_Logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className={`fixed left-0 right-0 z-50 flex justify-center transition-all duration-500 w-full ${isScrolled ? 'top-3 px-4' : 'top-0 px-0'}`}>
            <nav className={`relative w-full transition-all duration-500 flex items-center justify-between ${
                isScrolled
                    ? "max-w-6xl rounded-full bg-white/80 backdrop-blur-xl border border-white/30 shadow-[0_8px_30px_rgb(0,0,0,0.12)] px-4 md:px-6 py-3"
                    : "max-w-full rounded-none bg-transparent border-transparent px-4 md:px-8 lg:px-16 py-4 md:py-6 shadow-none"
            }`}>
                
                {/* Logo */}
                <div className="flex-shrink-0 flex items-center z-20">
                    <Link href="/">
                        <img 
                            src={telusurLogo} 
                            alt="Logo" 
                            className="h-10 md:h-12 w-auto object-contain pointer-events-none" 
                        />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10 text-[16px] font-medium font-sans">
                    <Link href="/" className="hover:text-black/50 transition duration-300">Beranda</Link>
                    <Link href="/" className="hover:text-black/50 transition duration-300">Artikel</Link>
                    <Link href="/" className="hover:text-black/50 transition duration-300">Acara</Link>
                    <Link href="/" className="hover:text-black/50 transition duration-300">Donasi</Link>
                </div>

                {/* Desktop CTA (Balancing the right side) */}
                <div className="hidden md:flex items-center z-20">
                    <Link href="/" className="px-6 py-2.5 bg-[#1b1b18] text-white rounded-full text-sm font-medium hover:bg-black transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm">
                        Gabung
                    </Link>
                </div>

                {/* Mobile Hamburger toggle */}
                <button
                    className="md:hidden flex flex-col gap-1.5 z-20 p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                    <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
                    <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                </button>

                {/* Mobile Menu Dropdown Bubble */}
                <div
                    className={`absolute md:hidden top-[120%] left-0 right-0 w-full bg-white/95 backdrop-blur-xl border border-black/5 shadow-2xl rounded-3xl transition-all duration-300 origin-top overflow-hidden
                    ${isOpen ? "opacity-100 scale-y-100 py-6" : "opacity-0 scale-y-0 h-0 py-0 pointer-events-none"}`}
                >
                    <div className="flex flex-col items-center gap-6 text-lg font-medium font-sans">
                        <Link href="/" className="hover:text-gray-500 transition" onClick={() => setIsOpen(false)}>Beranda</Link>
                        <Link href="/" className="hover:text-gray-500 transition" onClick={() => setIsOpen(false)}>Artikel</Link>
                        <Link href="/" className="hover:text-gray-500 transition" onClick={() => setIsOpen(false)}>Acara</Link>
                        <Link href="/" className="hover:text-gray-500 transition" onClick={() => setIsOpen(false)}>Donasi</Link>
                        <Link href="/" className="w-[80%] text-center px-6 py-3 mt-2 bg-[#1b1b18] hover:bg-black text-white rounded-full font-medium" onClick={() => setIsOpen(false)}>
                            Gabung Sekarang
                        </Link>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar;