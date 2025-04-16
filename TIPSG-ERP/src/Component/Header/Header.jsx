import React, { useState, useEffect, useContext } from "react";
import { SidebarTrigger } from "../../components/ui/sidebar";


const Header = () => {

    const [logout, setLogout] = useState(false);


    // useEffect(() => {
    //     if (darkMode) {
    //         document.documentElement.classList.add("dark");
    //         localStorage.setItem("theme", "dark");
    //     } else {
    //         document.documentElement.classList.remove("dark");
    //         localStorage.setItem("theme", "light");
    //     }
    // }, [darkMode]);

    useEffect(() => {
        if (logout) {
            const timer = setTimeout(() => setLogout(false), 10000);
            return () => clearTimeout(timer);
        }
    }, [logout]);

    return (
        <>

            <header className="flex sticky top-0 shrink-0 gap-2 border-b z-[50] h-16 bg-white dark:bg-gray-900 shadow-md items-center px-6">
                <SidebarTrigger className="-ml-1" />
                
            </header>




        </>

    );
};

export default Header;
