import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { AppSidebar } from '../../components/ui/app-sidebar';
import {
    SidebarInset,
    SidebarProvider,
} from '../../components/ui/sidebar';
import Header from '../Header/Header';
import { Button } from '../../components/ui/button';
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '../../components/ui/form';
import { Input } from '../../components/ui/input';
import { ArrowLeft } from 'lucide-react';

const Create_invoice = () => {
    const form = useForm();
    const goback = () => {
        window.history.back()
    }

    const onSubmit = (data) => {
        console.log('Form Submitted:', data);
    };

    return (
        <SidebarProvider style={{ '--sidebar-width': '15rem' }}>
            <AppSidebar />
            <SidebarInset>
                <Header />
                <main className="flex-1 p-4 sm:p-6 md:p-8" style={{ backgroundColor: "#faf4f0" }}>
                    <div className="mb-6">
                        <Button onClick={goback} variant="outline"><ArrowLeft /></Button>
                        <h2 className="text-3xl font-bold text-[#111111] font-sans">
                            Add <span className="text-[#DE6845]">Invoices</span>
                        </h2>
                    </div>

                    <FormProvider {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="bg-white border border-[#E8B18F] rounded-2xl shadow-lg p-6 sm:p-8 space-y-6"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Username Field */}
                                <FormField
                                    control={form.control}
                                    name="username"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Invoice Number</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="TIPSG-INV202501860" type="text" {...field} />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Start Date */}
                                <FormField
                                    control={form.control}
                                    name="startDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Student Id</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Student Id" type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Center Dropdown */}
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Center Code</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="RNS-TIPSG-CO-JPR-02" type="text" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {/* second line */}
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Student Name</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Student Name" type="text" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Contact " type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Invoice Date </FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Student Id" type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {/* third line */}
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Description </FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Description " type="text" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Amount</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Amount " type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Total Amount</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Total Amount" type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {/* fourth line */}
                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Transaction ID / Check No. / Loan No.</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Transaction ID / Check No. / Loan No." type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="totalAmount"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Total Amount</FormLabel>
                                            <FormControl>
                                                <select
                                                    {...field}
                                                    className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition"
                                                >
                                                    <option value="">Select Amount</option>
                                                    <option value="500">₹500</option>
                                                    <option value="1000">₹1000</option>
                                                    <option value="1500">₹1500</option>
                                                    <option value="2000">₹2000</option>
                                                </select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="center"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Status</FormLabel>
                                            <FormControl>
                                                <Input className="w-full border border-[#E8B18F] bg-[#FDF4EC] text-[#111111] p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DE6845] transition" placeholder="Active " type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">

                                <Button
                                    type="submit"
                                    className="bg-[#DE6845] hover:bg-[#C24E2E] text-white shadow-md transition"
                                >
                                    Submit
                                </Button>
                            </div>
                        </form>
                    </FormProvider>
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default Create_invoice;
