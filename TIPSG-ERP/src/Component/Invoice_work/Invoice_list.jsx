import { AppSidebar } from '../../components/ui/app-sidebar';
import { SidebarInset, SidebarProvider } from '../../components/ui/sidebar';
import React, { useState } from 'react';
import Header from '../Header/Header';

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import './invoice.css'
import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import { Calendar } from "../../components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../../components/ui/popover";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select"
import { NavLink, useNavigate } from 'react-router-dom';
const Invoice_list = () => {
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();
    const [selectedCenter, setSelectedCenter] = useState("");
    // const [error, setError] = useState("");

    const resetFields = () => {
        setStartDate(undefined);
        setEndDate(undefined);
    };
    const resetselect = () => {
        setSelectedCenter("");

    }
    const navigate = useNavigate
    return (
        <div>
            <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
                <AppSidebar />
                <SidebarInset>
                    <Header />
                    <main className="flex-1 p-4 sm:p-6 md:p-8" style={{ backgroundColor: "#faf4f0" }}>
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-[#111111] font-sans">
                                Filter <span className="text-[#DE6845]">Invoices</span>
                            </h2>
                            <p className="text-sm text-[#5F5F5F] mt-1">
                                Choose filters below to search invoice records
                            </p>
                        </div>

                        <div className="bg-white border border-[#E8B18F] rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
                            {/* Filter Inputs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Start Date */}
                                <div className="flex flex-col">
                                    <label className="text-sm font-medium text-[#5F5F5F] mb-2">Start Date</label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-full justify-start text-left font-medium border-[#E8B18F] bg-[#FDF4EC] text-[#111111]",
                                                    !startDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-[#DE6845]" />
                                                {startDate ? format(startDate, "dd-MM-yyyy") : <span>Select date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={startDate}
                                                onSelect={setStartDate}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>

                                {/* End Date */}
                                <div className="flex flex-col">
                                    <label className="text-sm font-medium text-[#5F5F5F] mb-2">End Date</label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-full justify-start text-left font-medium border-[#E8B18F] bg-[#FDF4EC] text-[#111111]",
                                                    !endDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-[#DE6845]" />
                                                {endDate ? format(endDate, "dd-MM-yyyy") : <span>Select date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={endDate}
                                                onSelect={setEndDate}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>

                                {/* Center Dropdown */}
                                <div className="flex flex-col">
                                    <label className="text-sm font-medium text-[#5F5F5F] mb-2">Center</label>
                                    <select
                                        value={selectedCenter}
                                        onChange={(e) => setSelectedCenter(e.target.value)}
                                        className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition"
                                    >
                                        <option value="">Select Center</option>
                                        <option value="Center1">Center 1</option>
                                        <option value="Center2">Center 2</option>
                                    </select>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
                                <Button
                                    onClick={resetFields}
                                    variant="outline"
                                    className="border-[#DE6845] text-[#DE6845] hover:bg-[#FDF4EC] transition"
                                >
                                    Search Dates
                                </Button>
                                <Button
                                    onClick={resetselect}
                                    className="bg-[#DE6845] hover:bg-[#C24E2E] text-white shadow-md transition"
                                >
                                    Search Center
                                </Button>
                            </div>
                        </div>
                        {/* invoice list */}

                        <div className='mt-10'>
                            <h2 className="text-3xl font-bold text-[#111111] font-sans">
                                Invoices <span className="text-[#DE6845]">List</span>
                            </h2>
                            <div className="flex flex-wrap justify-end gap-4 m-5">
                                <Select className="w-full sm:w-[20em] border border-[#E8B18F] text-[#111111] p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition shadow-md">
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Filter Payment Mode" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel> Payment Mode</SelectLabel>
                                            <SelectItem value="apple">Online</SelectItem>
                                            <SelectItem value="banana">Cash</SelectItem>
                                            <SelectItem value="blueberry">Cheque</SelectItem>
                                            <SelectItem value="grapes">Loan</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <Button className="w-full sm:w-auto bg-[#DE6845] hover:bg-[#C24E2E] text-white shadow-md transition">
                                    Export To Excel
                                </Button>

                                <NavLink to="/Create_Invoice"><Button className="w-full sm:w-auto bg-[#DE6845] hover:bg-[#C24E2E] text-white shadow-md transition">
                                    Create Invoice
                                </Button> </NavLink>
                            </div>


                        </div>
                    </main>



                </SidebarInset>
            </SidebarProvider>
        </div>
    );
};

export default Invoice_list;
