import { AppSidebar } from '../../components/ui/app-sidebar';
import { SidebarInset, SidebarProvider } from '../../components/ui/sidebar';
import React from 'react';
import Header from '../Header/Header';
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../components/ui/button";
import { ArrowLeft } from 'lucide-react';
import { toast } from "sonner";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "../../components/ui/select"; // ShadCN Select

// ✅ Zod Schema (Updated with enum)
const courseSchema = z.object({
    courseName: z.string().min(1, "Course name is required"),
    coursePrice: z.string().min(1, "Course price is required"),
    status: z.enum(["Active", "Inactive"], { required_error: "Status is required" }),
    type: z.enum(["Degree", "Non-Degree"], { required_error: "Type is required" }),
    duration: z.enum(
        ["3 Year", "2 Year", "1 Year", "7 Months", "6 Months", "2 Months", "14 Months"],
        { required_error: "Duration is required" }
    ),
});

const CourseCreate = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(courseSchema),
        defaultValues: {
            courseName: '',
            coursePrice: '',
            status: undefined,
            type: undefined,
            duration: undefined,
        },
    });

    const onSubmit = (data) => {
        console.log("Submitted Data:", data);
        toast.success("Course added successfully!");
        reset({
            courseName: '',
            coursePrice: '',
            status: undefined,
            type: undefined,
            duration: undefined,
        });
        setTimeout(() => {
            window.location.reload(); 
        }, 100);
    };
    const onError = (errors) => {
        toast.error("Please fill in all required fields.");
    };
    const goBack = () => {
        window.history.back();
    };

    return (
        <div>
            <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
                <AppSidebar />
                <SidebarInset>
                    <Header />
                    <main className="flex-1 p-4 sm:p-6 md:p-8" style={{ backgroundColor: "#faf4f0" }}>
                        <div className="mb-6 flex items-center justify-between">
                            <Button
                                onClick={goBack}
                                variant="outline"
                                className="border-[#E8B18F] text-[#DE6845] hover:bg-[#DE6845] hover:text-white transition"
                            >
                                <ArrowLeft className="mr-2" />
                                Back Courses
                            </Button>
                            <h2 className="text-3xl font-bold text-[#111111] font-sans">
                                Add <span className="text-[#DE6845]">Course</span>
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit,onError)}>
                            <div className="bg-white border border-[#E8B18F] rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                                    {/* Course Name */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#5F5F5F] mb-2">Course Name</label>
                                        <input
                                            type="text"
                                            {...register("courseName")}
                                            className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md"
                                            placeholder="Enter course name"
                                        />
                                        {errors.courseName && <p className="text-red-500 text-sm mt-1">{errors.courseName.message}</p>}
                                    </div>

                                    {/* Course Price */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#5F5F5F] mb-2">Course Price</label>
                                        <input
                                            type="number"
                                            {...register("coursePrice")}
                                            className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md"
                                            placeholder="Enter course price"
                                        />
                                        {errors.coursePrice && <p className="text-red-500 text-sm mt-1">{errors.coursePrice.message}</p>}
                                    </div>

                                    {/* Status */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#5F5F5F] mb-2">Status</label>
                                        <Controller
                                            control={control}
                                            name="status"
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                                                    <SelectTrigger className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md">
                                                        <SelectValue placeholder="Select status" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Active">Active</SelectItem>
                                                        <SelectItem value="Inactive">Inactive</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>}
                                    </div>

                                    {/* Type */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#5F5F5F] mb-2">Type</label>
                                        <Controller
                                            control={control}
                                            name="type"
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                                                    <SelectTrigger className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md">
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Degree">Degree</SelectItem>
                                                        <SelectItem value="Non-Degree">Non-Degree</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}
                                    </div>

                                    {/* Duration */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#5F5F5F] mb-2">Duration</label>
                                        <Controller
                                            control={control}
                                            name="duration"
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                                                    <SelectTrigger className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md">
                                                        <SelectValue placeholder="Select duration" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="3 Year">3 Year</SelectItem>
                                                        <SelectItem value="2 Year">2 Year</SelectItem>
                                                        <SelectItem value="1 Year">1 Year</SelectItem>
                                                        <SelectItem value="7 Months">7 Months</SelectItem>
                                                        <SelectItem value="6 Months">6 Months</SelectItem>
                                                        <SelectItem value="2 Months">2 Months</SelectItem>
                                                        <SelectItem value="14 Months">14 Months</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        {errors.duration && <p className="text-red-500 text-sm mt-1">{errors.duration.message}</p>}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end pt-4">
                                    <Button
                                        type="submit"
                                        className="bg-[#DE6845] hover:bg-[#C24E2E] text-white shadow-md transition px-9"
                                    >
                                        Submit
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </main>
                </SidebarInset>
            </SidebarProvider>
        </div>
    );
};

export default CourseCreate;
