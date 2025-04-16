import React, { useState, useEffect, useContext } from "react";
import { SidebarTrigger } from "../../components/ui/sidebar";


const Header = () => {
    return (
        <>
            <header className="flex sticky top-0 shrink-0 gap-2 border-b z-[50] h-16 bg-white dark:bg-gray-900 shadow-md items-center px-6">
                <SidebarTrigger className="-ml-1" />
                <div className="flex w-full items-center justify-between">
                <h1 className="text-2xl ps-9 font-semibold text-blue-700 dark:text-white">
                        {/* {activePage} */}
                        Dashboard
                    </h1>   
                </div>
            </header>
        </>

    );
};

export default Header;
