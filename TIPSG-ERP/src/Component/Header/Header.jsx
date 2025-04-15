import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50 border-b">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="text-2xl font-bold text-blue-600 tracking-wide">
                    Dash<span className="text-gray-800">Board</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                    <a href="#" className="hover:text-blue-600 transition-all">Home</a>
                    <a href="#" className="hover:text-blue-600 transition-all">Analytics</a>
                    <a href="#" className="hover:text-blue-600 transition-all">Users</a>
                    <a href="#" className="hover:text-blue-600 transition-all">Settings</a>
                </nav>

                {/* User Avatar */}
                <div className="hidden md:flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                        SC
                    </div>
                </div>

                {/* Mobile Menu Icon */}
                <div className="md:hidden">
                    <button onClick={toggleMobileMenu} aria-label="Toggle Menu">
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-gray-800" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-800" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white px-4 pb-4 border-t shadow-sm animate-fade-in-down">
                    <nav className="flex flex-col gap-4 text-gray-700 font-medium">
                        <a href="#" className="hover:text-blue-600 transition-all">Home</a>
                        <a href="#" className="hover:text-blue-600 transition-all">Analytics</a>
                        <a href="#" className="hover:text-blue-600 transition-all">Users</a>
                        <a href="#" className="hover:text-blue-600 transition-all">Settings</a>
                    </nav>

                    {/* Mobile Avatar */}
                    <div className="mt-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                            SC
                        </div>
                        <span className="text-sm font-medium text-gray-800">Shivam Chahar</span>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
