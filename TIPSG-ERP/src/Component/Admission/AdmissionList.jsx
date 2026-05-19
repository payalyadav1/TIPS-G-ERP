import React, { useState } from 'react'
import './Admission.css'
import { AppSidebar } from '../../components/ui/app-sidebar'
import { SidebarInset, SidebarProvider } from '../../components/ui/sidebar'
import Header from '../Header/Header'
import { Badge, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarImage } from "../../components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "../../components/ui/dropdown-menu";



import { format } from "date-fns";
import { CalendarIcon, Search } from "lucide-react";

import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import { Calendar } from "../../components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../../components/ui/popover";
import { useNavigate } from 'react-router-dom'



const AdmissionList = () => {
    const studentData = [
        {
            id: 259,
            studentId: "RNS-TIPSG-202507259",
            fullName: "karan",
            course: "Full Stack Software Developer",
            duration: "3 Year",
            amount: 450000,
            admissionDate: "2025-04-01",
            gender: "Male",
            photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq9x0uRWgcwnX6ctEJyHVDVrKNnkDqq1Ikfw&s",
            status: "Ongoing",
        },
    ];


    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();
    const [selectedCenter, setSelectedCenter] = useState("");
    const [error, setError] = useState("");

    const resetFields = () => {
        setStartDate(undefined);
        setEndDate(undefined);
    };
    const resetselect = () => {
        setSelectedCenter("");

    }

    const navigate = useNavigate();

    return (
        <div>
            <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
                <AppSidebar />
                <SidebarInset>
                    <Header />
                    <main className="flex-1 p-4 sm:p-6 md:p-8" >
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-[#111111] font-sans">
                                Filter <span className="text-[#1F51FF]">Admission List</span>
                            </h2>
                            <p className="text-sm text-[#5F5F5F] mt-1">
                                Choose filters below to search invoice records
                            </p>
                        </div>

                        <div className="bg-white border border-[#4BCBEB] rounded-2xl shadow-md p-6 sm:p-8 space-y-6">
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
                                                    "w-full border justify-start border-[#4BCBEB] bg-[#F1FCFF] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2  transition",
                                                    !startDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-[#4BCBEB]" />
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
                                                    "w-full justify-start border border-[#4BCBEB] bg-[#F1FCFF] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2  transition",
                                                    !endDate && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-[#4BCBEB]" />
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
                                        className="w-full border border-[#4BCBEB] bg-[#F1FCFF] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2  transition"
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
                                    className="border-[#1F51FF]  hover:bg-[#FDF4EC] transition"
                                >
                                    Search Dates
                                </Button>
                                <Button
                                    onClick={resetselect}
                                    className="bg-[#1F51FF] hover:bg-[#1d4ed8] text-white shadow-md transition"
                                >
                                    Search Center
                                </Button>
                            </div>
                        </div>

                        <div className="mb-6 mt-10   ">
                            <h2 className="text-3xl font-bold  font-sans">
                                Admission <span className="text-[#1F51FF]"> List</span>
                            </h2>

                        </div>



                        <div className="bg-white border border-[#4BCBEB] rounded-2xl shadow-md p-6 sm:p-8 space-y-6 mt-5">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm text-gray-700">
                                    Showing <strong>1 to 1</strong> of 1 entries
                                </p>
                                <div className="relative w-[300px]">
                                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-700" />
                                    <input
                                        type="text"
                                        placeholder="search your Student here"
                                        className="w-full  border-[#4BCBEB] bg-[#F1FCFF]  pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none  "
                                    />
                                </div>
                            </div>

                            <div className="overflow-x-auto rounded-md border">
                                <table className="min-w-full text-sm">
                                    <thead className="bg-white border-b">
                                        <tr className=" text-left">
                                            <th className="p-3">ID</th>
                                            <th className="p-3">Student ID</th>
                                            <th className="p-3">Full Name</th>
                                            <th className="p-3">Course</th>
                                            <th className="p-3">Course Duration</th>
                                            <th className="p-3">Amount</th>
                                            <th className="p-3">Admission Date</th>
                                            <th className="p-3">Gender</th>
                                            <th className="p-3">Photo</th>
                                            <th className="p-3">Course Status</th>
                                            <th className="p-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {studentData.map((student) => (
                                            <tr key={student.id} className="bg-gray-50">
                                                <td className="p-3">{student.id}</td>
                                                <td className="p-3">{student.studentId}</td>
                                                <td className="p-3 capitalize">{student.fullName}</td>
                                                <td className="p-3">{student.course}</td>
                                                <td className="p-3">{student.duration}</td>
                                                <td className="p-3">{student.amount}</td>
                                                <td className="p-3">{student.admissionDate}</td>
                                                <td className="p-3">{student.gender}</td>
                                                <td className="p-3">
                                                    <Avatar className="h-12 w-12 rounded-md overflow-hidden">
                                                        <AvatarImage className="rounded-full" src={student.photo} alt="student" />
                                                    </Avatar>
                                                </td>
                                                <td className="p-3">

                                                    <Button className="bg-[#1F51FF] hover:bg-[#1d4ed8] h-7 rounded-xl">{student.status}</Button>
                                                </td>
                                                <td className="p-3">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger className="outline-none text-xl font-bold">
                                                            ⋮
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent>
                                                            <DropdownMenuItem onClick={() => navigate("/profile")}>view profile</DropdownMenuItem>
                                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                                            <DropdownMenuItem>Create Invoice</DropdownMenuItem>
                                                            <DropdownMenuItem>payment-schedule</DropdownMenuItem>
                                                            <DropdownMenuItem>print-paymen-schedule</DropdownMenuItem>
                                                            <DropdownMenuItem>print-student-details</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex justify-end mt-4 text-sm space-x-6">
                                <span className="cursor-pointer hover:underline text-[#1d4ed8]">First</span>
                                <span className="cursor-pointer hover:underline text-[#1d4ed8]">Previous</span>
                                <span className="bg-[#1F51FF] hover:bg-[#1d4ed8] text-white px-2 py-1 rounded-full">1</span>
                                <span className="cursor-pointer hover:underline text-[#1d4ed8]">Next</span>
                                <span className="cursor-pointer hover:underline text-[#1d4ed8]">Last</span>
                            </div>
                        </div>
                    </main>
                </SidebarInset>
            </SidebarProvider>
        </div>
    )
}

export default AdmissionList
