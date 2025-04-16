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
import { toast } from "sonner";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../components/ui/pagination'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu'
import './course.css'
import { Navigate, useNavigate } from 'react-router-dom'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog'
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

];


const Courses = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 14;

    const totalPages = Math.ceil(Coursess.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCourses = Coursess.slice(indexOfFirstItem, indexOfLastItem);
    const navigate = useNavigate()
    const [DeleteCourse, setDelete] = useState(false)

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
                <main className="flex-1 overflow-auto" >
                    <div className="flex flex-1 flex-col gap-4 pt-0">
                        <div className="grid shadow-md shadow-blue-300/30">
                            <Disclosure as="nav" className="shadow">
                                <div className="px-4 lg:px-8">
                                    <div className="flex justify-between h-16 items-center w-full">
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-2 sm:px-4 md:px-6 lg:px-8 py-4">
                                            <Button
                                                onClick={() => {
                                                    navigate("/Courses-Form")
                                                }}
                                                variant="outline" className=" w-full sm:w-auto rounded-md px-4 py-2 text-sm font-medium border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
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
                            <div className="border border-gray-200 rounded-md overflow-hidden p-2">
                            <div className="flex items-center justify-between px-2 py-2">
                                            <p className="font-bold text-gray-600 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px]">
                                                Showing entries : {currentCourses.length}
                                            </p>
                                        </div>
                                <Table className="w-full table-fixed text-[14px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px] ">
                                    
                                    <TableHeader>
                                        

                                        <TableRow>

                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">ID</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Course Name</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Duration</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Course Price</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Type</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Status</TableHead>
                                            <TableHead className="font-semibold  text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px]">Action</TableHead>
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
                                                                className="w-6 h-6 sm:w-5 sm:h-5 md:w-6 md:h-6 p-0 bg-blue-500 hover:bg-blue-600 text-white"
                                                            >
                                                                <EllipsisVertical className="w-4 h-4 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent className="w-32">
                                                            <DropdownMenuItem onClick={() => console.log("Edit clicked")}>
                                                                Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => setDelete(true)}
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
                                    {/* //Delete data */}
                                    <Dialog open={DeleteCourse} onOpenChange={setDelete}>
                                        <DialogContent
                                            onPointerDownOutside={(e) => e.preventDefault()}
                                            onEscapeKeyDown={(e) => e.preventDefault()}
                                            className="sm:max-w-[425px] shadow-lg p-6 rounded-lg"
                                        >
                                            <DialogHeader>
                                                <DialogTitle className="text-center text-[29px]">
                                                    Delete Course
                                                </DialogTitle>
                                                <DialogDescription className="text-center text-md">
                                                    Are you sure you want to delete this course?
                                                </DialogDescription>
                                            </DialogHeader>

                                            <hr className="mt-5" />
                                            <div className="flex justify-center">
                                                <Button
                                                    onClick={() => {
                                                        toast.success("Course deleted successfully!", {
                                                            duration: 2000,
                                                        });
                                                        setDelete(false);

                                                    }}
                                                    type="button"
                                                    className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                                                >
                                                    Delete Course
                                                </Button>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                    <TableFooter >
                                        <TableRow >
                                            <TableCell className="pt-5" colSpan={7}>
                                                <Pagination >
                                                    <PaginationContent>
                                                        <PaginationItem>
                                                            <PaginationPrevious
                                                                className="bg-gray-200 hover:bg-gray-300 me-5 dark:bg-gray-700 dark:hover:bg-gray-800"
                                                                href="#"
                                                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                                            />
                                                        </PaginationItem>

                                                        {Array.from({ length: totalPages }, (_, i) => (
                                                            <PaginationItem key={i}>
                                                                <PaginationLink
                                                                    href="#"
                                                                    onClick={() => setCurrentPage(i + 1)}
                                                                    className={`px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-md hover:bg-gray-200  ${currentPage === i + 1
                                                                        ? "bg-blue-500 hover:bg-blue-600 text-white hover:text-white"
                                                                        : "bg-blue-500 hover:bg-blue-600 "
                                                                        }`}
                                                                >
                                                                    {i + 1}
                                                                </PaginationLink>
                                                            </PaginationItem>
                                                        ))}

                                                        <PaginationItem>
                                                            <PaginationNext
                                                                className="bg-gray-200 hover:bg-gray-300 ms-5 dark:bg-gray-700 dark:hover:bg-gray-800"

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
