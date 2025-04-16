import React, { useState } from 'react'
import { AppSidebar } from '../../components/ui/app-sidebar'
import { SidebarInset, SidebarProvider } from '../../components/ui/sidebar'
import Header from '../Header/Header'
import { Button } from '../../components/ui/button'
import { Disclosure } from '@headlessui/react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "../../components/ui/table"
import { EllipsisVertical } from 'lucide-react'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../components/ui/pagination'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu'
import './course.css'
const Coursess = [
    { CourseName: "React Native", CourseTime: "3 years", CourseAmount: "25000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Flutter", CourseTime: "3 years", CourseAmount: "20000", CourseType: "Non-Degree", CourseStatus: "Inactive" },
    { CourseName: "Node.js", CourseTime: "3 years", CourseAmount: "22000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "Python", CourseTime: "3 years", CourseAmount: "18000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Java", CourseTime: "3 years", CourseAmount: "24000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "Angular", CourseTime: "3 years", CourseAmount: "26000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Vue.js", CourseTime: "3 years", CourseAmount: "21000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Django", CourseTime: "3 years", CourseAmount: "23000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "Spring Boot", CourseTime: "3 years", CourseAmount: "25000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "MongoDB", CourseTime: "3 years", CourseAmount: "15000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "Kotlin", CourseTime: "3 years", CourseAmount: "20000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "C++", CourseTime: "3 years", CourseAmount: "19000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Swift", CourseTime: "3 years", CourseAmount: "21000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "Go", CourseTime: "3 years", CourseAmount: "22000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "SQL", CourseTime: "3 years", CourseAmount: "17000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "Ruby on Rails", CourseTime: "3 years", CourseAmount: "25000", CourseType: "Non-Degree", CourseStatus: "Inactive" },
    { CourseName: "Laravel", CourseTime: "3 years", CourseAmount: "23000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "PHP", CourseTime: "3 years", CourseAmount: "18000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "HTML/CSS", CourseTime: "3 years", CourseAmount: "15000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "TypeScript", CourseTime: "3 years", CourseAmount: "20000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Next.js", CourseTime: "3 years", CourseAmount: "26000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "Nuxt.js", CourseTime: "3 years", CourseAmount: "24000", CourseType: "Non-Degree", CourseStatus: "Inactive" },
    { CourseName: "Svelte", CourseTime: "3 years", CourseAmount: "20000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "Tailwind CSS", CourseTime: "3 years", CourseAmount: "15000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Bootstrap", CourseTime: "3 years", CourseAmount: "16000", CourseType: "Non-Degree", CourseStatus: "Inactive" },
    { CourseName: "Figma", CourseTime: "3 years", CourseAmount: "14000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "UI/UX Design", CourseTime: "3 years", CourseAmount: "22000", CourseType: "Certificate", CourseStatus: "Active" },
    { CourseName: "GraphQL", CourseTime: "3 years", CourseAmount: "21000", CourseType: "Certificate", CourseStatus: "Inactive" },
    { CourseName: "Firebase", CourseTime: "3 years", CourseAmount: "23000", CourseType: "Non-Degree", CourseStatus: "Active" },
    { CourseName: "Redux", CourseTime: "3 years", CourseAmount: "20000", CourseType: "Non-Degree", CourseStatus: "Active" },
];


const Courses = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 14;

    const totalPages = Math.ceil(Coursess.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCourses = Coursess.slice(indexOfFirstItem, indexOfLastItem);

    // const handlePrev = () => {
    //     if (currentPage > 1) setCurrentPage(currentPage - 1);
    // };

    // const handleNext = () => {
    //     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    // };

    return (
        <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
            <AppSidebar />
            <SidebarInset>
                <Header />
                <main className="flex-1 overflow-auto bg-[#faf4f0]" >
                    <div className="flex flex-1 flex-col gap-4 pt-0 bg-white">
                        <div className="grid shadow-md shadow-blue-300/30">
                            <Disclosure as="nav" className="shadow">
                                <div className="px-4 lg:px-8">
                                    <div className="flex justify-between h-16 items-center w-full">
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-2 sm:px-4 md:px-6 lg:px-8 py-4">
                                            <Button variant="outline" className=" w-full sm:w-auto rounded-md px-4 py-2 text-sm font-medium border-[#DE6845] text-[#DE6845] hover:bg-[#DE6845] hover:text-white">
                                                Create Courses
                                            </Button>

                                        </div>
                                    </div>
                                </div>
                            </Disclosure> 
                        </div>
                    </div>

                    <div className="mt-6" >
                        <div className="mt-6 px-2 sm:px-4 md:px-6 lg:px-8">
                            <div className="rounded-md border border-gray-200 overflow-hidden bg-white">
                            <Table className="w-full table-fixed text-[14px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px] ">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">ID</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Course Name</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Duration</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Course Price</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Type</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Status</TableHead>
                                            <TableHead className="font-semibold text-black text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody className="text-sm sm:text-base">
                                        {currentCourses.map((course, index) => (
                                            <TableRow className="py-1" key={index}>
                                                <TableCell className="font-medium py-1 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{indexOfFirstItem + index + 1}</TableCell>
                                                <TableCell className="font-medium py-1 text-[9px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{course.CourseName}</TableCell>
                                                <TableCell className="font-medium py-1 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{course.CourseTime}</TableCell>
                                                <TableCell className="font-medium py-1 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{course.CourseAmount}</TableCell>
                                                <TableCell className="font-medium py-1 text-[8px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{course.CourseType}</TableCell>
                                                <TableCell className="font-medium py-1 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">{course.CourseStatus}</TableCell >
                                                <TableCell className="font-medium py-1 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button
                                                                size="icon"
                                                                className="w-6 h-6 sm:w-5 sm:h-5 md:w-6 md:h-6 p-0 color"
                                                            >
                                                                <EllipsisVertical className="w-4 h-4 sm:w-3 sm:h-3 md:w-4 md:h-4"  />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent className="w-32">
                                                            <DropdownMenuItem onClick={() => console.log("Edit clicked")}>
                                                                Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => console.log("Delete clicked")}
                                                                className="text-red-500 focus:text-red-600"
                                                            >
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>

                                    <TableFooter >
                                        <TableRow >
                                            <TableCell className="pt-5" colSpan={7}>
                                                <Pagination >
                                                    <PaginationContent>
                                                        <PaginationItem>
                                                            <PaginationPrevious
                                                                className="bg-gray-200 hover:bg-gray-300"
                                                                href="#"
                                                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                                            />
                                                        </PaginationItem>

                                                        {Array.from({ length: totalPages }, (_, i) => (
                                                            <PaginationItem key={i}>
                                                                <PaginationLink
                                                                    href="#"
                                                                    onClick={() => setCurrentPage(i + 1)}
                                                                    className={`px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-md hover:bg-gray-200 ${currentPage === i + 1
                                                                        ? "color2"
                                                                        : "color3"
                                                                        }`}
                                                                >
                                                                    {i + 1}
                                                                </PaginationLink>
                                                            </PaginationItem>
                                                        ))}

                                                        <PaginationItem>
                                                            <PaginationNext
                                                                className="bg-gray-200 hover:bg-gray-300"
                                                                
                                                                href="#"
                                                                onClick={() =>
                                                                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                                                                }
                                                            />
                                                        </PaginationItem>
                                                    </PaginationContent>
                                                </Pagination>
                                            </TableCell>
                                        </TableRow>
                                    </TableFooter>
                                </Table>
                            </div>
                        </div>

                        <p className="text-center pt-5 pb-5 text-xs sm:text-sm">TIPS-G © 2022. All rights reserved.</p>
                    </div>

                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default Courses
