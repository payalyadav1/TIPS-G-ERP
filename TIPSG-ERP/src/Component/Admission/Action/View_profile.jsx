import React from 'react'

import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Avatar, AvatarImage } from "../../../components/ui/avatar";
import { Input } from "../../../components/ui/input";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { SidebarInset, SidebarProvider } from '../../../components/ui/sidebar';
import { AppSidebar } from '../../../components/ui/app-sidebar';
import Header from '../../Header/Header';


const View_profile = () => {
  return (
    <div>
         <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
                <AppSidebar />
                <SidebarInset>
                    <Header />
        <div className="grid grid-cols-1 md:grid-cols-4 min-h-screen bg-gray-50">
        <Card className="col-span-1 p-4 rounded-none border-r min-h-screen">
  <CardContent className="flex flex-col items-center gap-4">
    <Avatar className="w-24 h-24">
      <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq9x0uRWgcwnX6ctEJyHVDVrKNnkDqq1Ikfw&s" />
    </Avatar>

    <div className="text-center">
      <h2 className="text-xl font-bold">Karan</h2>
      <p className="text-base text-muted-foreground font-medium">DOB: 2006-09-04</p>
    </div>

    <div className="text-base font-medium w-full space-y-4">
      <p>🆔 <span className="font-semibold">Student ID:</span> RNS-TIPSG-202507259</p>
      <p>👤 <span className="font-semibold">Student Name:</span> Karan</p>
      <p>📧 <span className="font-semibold">Email ID:</span> dheerajjkumawat@gmail.com</p>
      <p>🎂 <span className="font-semibold">DOB:</span> 2006-09-04</p>
      <p>📱 <span className="font-semibold">Personal No:</span> 95598454844</p>
      <p>📞 <span className="font-semibold">Parents No:</span> 54151515415</p>
      <p>🏠 <span className="font-semibold">Address:</span> ejrkgfbnuioerfhb</p>
      <p>🎓 <span className="font-semibold">Course:</span> Full Stack Software Developer</p>
      <p>⏳ <span className="font-semibold">Course Duration:</span> 3 Year</p>
      <p>👨 <span className="font-semibold">Gender:</span> Male</p>
      <p>📅 <span className="font-semibold">Admission Date:</span> 2025-04-01</p>
      <p>📘 <span className="font-semibold">Course Status:</span> Ongoing</p>
    </div>
  </CardContent>
</Card>




      {/* Main Content */}
      <div className="col-span-3 p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">Net Course Fees</h3>
              <div className="text-sm space-y-1">
                <p>₹ 450,000.00</p>
                 </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">Total Paid Fees</h3>
              <div className="text-sm space-y-1">
                <p>₹ 12,222.00</p>
                 </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">Remain Fees</h3>
              <div className="text-sm space-y-1">
                <p>₹ 437,778.00</p>
                 </div>
            </CardContent>
          </Card>
         
        </div>

        <Card>
          <CardContent className="p-4">
            <Tabs defaultValue="trips">
              <TabsList>
                <TabsTrigger value="trips">Trips</TabsTrigger>
                <TabsTrigger value="drivers">Reimbursement Drivers</TabsTrigger>
                <TabsTrigger value="locations">Locations</TabsTrigger>
                <TabsTrigger value="contacts">Contacts</TabsTrigger>
                <TabsTrigger value="medical">Medical Info</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex justify-between items-center mt-4">
              <h4 className="text-md font-semibold">Paid Fess Installment Details</h4>
              <Button size="sm">+ New Trip</Button>
            </div>
            <div className="mt-4 space-y-2">
              
              {[
                { date: "25.08.2022", status: "Assigned" },
                { date: "27.08.2022", status: "Assigned" },
                { date: "30.08.2022", status: "Assigned" },
                { date: "15.09.2022", status: "Canceled" },
                { date: "21.09.2022", status: "Assigned" },
              ].map((trip, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center text-sm border p-2 rounded-md"
                >
                  <span>{trip.date}</span>
                  <Badge
                    variant={trip.status === "Canceled" ? "destructive" : "default"}
                  >
                    {trip.status}
                  </Badge>
                  
                  <span>9:32 AM</span>
                  <span className="truncate">
                    4100 Hutchinson River Apt.5H → 52-34 Van Dam St rm603
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
      </SidebarInset>
      </SidebarProvider>
   
    </div>
  )
}

export default View_profile
