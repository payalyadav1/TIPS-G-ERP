import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Eye, EyeOff } from 'lucide-react';
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Label } from "../../components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form';
// import { useNavigate } from 'react-router-dom';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import "animate.css";
import { Navigate, useNavigate } from 'react-router-dom';


const FormSchema = z.object({
    Type: z.enum(["Admin", "Employee"], {
        required_error: "Type is required",
    }),
    Email: z.string().email("Invalid Email and UserName"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const form = useForm({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            Email: '',
            password: '',
            terms: false,
        },
    });

    const onSubmit = (data, event) => {
        event.preventDefault(); // Prevent page refresh
        console.log('Form data:', data);
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* Left Section */}
            <div className="bg-gradient-to-b from-blue-600 to-blue-400 text-white flex flex-col items-center justify-center p-10 relative">
                <div className="text-center">
                    <h2 className="text-5xl font-medium animate__animated animate__zoomInLeft animate__delay-0.1s animate__duration-1s">
                        Welcome to
                    </h2>
                    <h1 className="text-3xl font-bold mt-2 mb-4 animate__animated animate__zoomInLeft animate__delay-0.1s animate__duration-1s">
                        TIPS-G ERP
                    </h1>

                    <p className="text-sm text-white/80 max-w-xs animate__animated animate__zoomInLeft animate__delay-0.1s animate__duration-1s">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center justify-center p-5 bg-white">
                <div className="w-full max-w-md">
                    <h2 className="text-2xl font-semibold text-gray-800 text-center">Login your account</h2>
                    <p className='text-gray-500 sm:mt-4 text-center mb-6 sm:mb-10 text-sm sm:text-lg'>Enter your credentials to access the dashboard.</p>

                    <Card className="w-full max-w-md  sm:max-w-lg rounded-2xl shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-2xl sm:text-3xl text-center font-bold text-blue-600">Login</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
                                    {/* Type Dropdown */}
                                    <FormField
                                        control={form.control}
                                        name="Type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700 font-semibold text-lg sm:text-xl">Select Type</FormLabel>
                                                <FormControl>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <SelectTrigger className="w-full border-gray-300 rounded-xl p-3 sm:p-5 shadow-lg focus:ring-1 focus:ring-blue-500">
                                                            <SelectValue placeholder="Select your type" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem className="text-sm" value="Admin">Admin/Center</SelectItem>
                                                            <SelectItem className="text-sm" value="Employee">Employee</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* Email */}
                                    <FormField
                                        control={form.control}
                                        name="Email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700 font-semibold text-lg sm:text-xl">Email</FormLabel>
                                                <FormControl>
                                                    <div className="relative flex items-center">
                                                        <Input
                                                            className="w-full border-gray-300 rounded-xl pl-12 p-3 sm:p-5 focus:ring-4 focus:ring-blue-500 shadow-lg text-sm"
                                                            placeholder="Enter Your Email"
                                                            type="Email"
                                                            {...field}
                                                        />
                                                        <span className="absolute right-4 text-gray-500">
                                                            <Mail size={21} />
                                                        </span>
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* Password */}
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-gray-700 font-semibold text-lg sm:text-xl">Password</FormLabel>
                                                <FormControl>
                                                    <div className="relative flex items-center">
                                                        <Input
                                                            className="w-full border-gray-300 rounded-xl p-3 sm:p-5 pr-12 focus:ring-4 focus:ring-blue-500 shadow-lg"
                                                            placeholder="Enter Your Password"
                                                            type={showPassword ? "text" : "password"}
                                                            {...field}
                                                        />
                                                        <span
                                                            className="absolute right-4 text-gray-500 cursor-pointer"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                        >
                                                            {showPassword ? <Eye size={21} /> : <EyeOff size={21} />}
                                                        </span>
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* Submit Button */}
                                    <Button
                                    onClick={()=>navigate('/Course-List')}
                                        className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 sm:py-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-xl text-lg sm:text-xl font-bold"
                                        type="submit"
                                    >
                                        Login
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
};

export default Login;
