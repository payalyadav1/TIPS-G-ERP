import { Card, CardContent } from "../../../src/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

const dataSummary = [
  { name: "Expected", value: 450000 },
  { name: "Received", value: 12222 },
  { name: "Pending", value: 437778 },
];

const COLORS = ["#a78bfa", "#6ee7b7", "#fca5a5"];

export default function CollectionDashboard() {
  return (
    <>
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-yellow-50">
            <CardContent className="pt-6 space-y-3">
              <h2 className="text-lg font-semibold">Today's Collection</h2>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Expected collection
                </span>
                <span>₹ 0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Amount Received
                </span>
                <span>₹ 0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Amount Pending
                </span>
                <span>₹ 0.00</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-rose-100">
            <CardContent className="pt-6 space-y-3">
              <h2 className="text-lg font-semibold">Monthly Collection</h2>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Expected collection
                </span>
                <span>₹ 75,000.00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Amount Received
                </span>
                <span>₹ 12,222.00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-blue-700">
                  Pending collection
                </span>
                <span>₹ 62,778.00</span>
              </div>
            </CardContent>
          </Card>
        </div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<Card className="bg-purple-100 text-center shadow">
  <CardContent className="pt-6">
    <h3 className="text-md font-semibold text-gray-600">Total Expected</h3>
    <p className="text-3xl font-bold text-purple-700">₹ 450,000.00</p>
  </CardContent>
</Card>

<Card className="bg-green-100 text-center shadow">
  <CardContent className="pt-6">
    <h3 className="text-md font-semibold text-gray-600">Total Received</h3>
    <p className="text-3xl font-bold text-green-700">₹ 12,222.00</p>
  </CardContent>
</Card>

<Card className="bg-pink-100 text-center shadow">
  <CardContent className="pt-6">
    <h3 className="text-md font-semibold text-gray-600">Total Pending</h3>
    <p className="text-3xl font-bold text-pink-700">₹ 437,778.00</p>
  </CardContent>
</Card>
</div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-bold mb-4">Collection Breakdown (Bar)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={dataSummary}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="font-bold mb-4">Collection Breakdown (Pie)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={dataSummary}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    label
                  >
                    {dataSummary.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}





// import { Card, CardContent } from "../../../src/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const dataSummary = [
//   { name: "Expected", value: 450000 },
//   { name: "Received", value: 12222 },
//   { name: "Pending", value: 437778 },
// ];

// export default function CollectionDashboard() {
//   return (
//     <>
//       <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
//         {/* Summary Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card className="bg-yellow-100 shadow-md">
//             <CardContent className="pt-6 space-y-4">
//               <h2 className="text-xl font-bold text-gray-800">Today's Collection</h2>
//               <div className="space-y-2 text-gray-700">
//                 <div className="flex justify-between font-medium">
//                   <span>Expected collection</span>
//                   <span>₹ 0.00</span>
//                 </div>
//                 <div className="flex justify-between font-medium">
//                   <span>Amount Received</span>
//                   <span>₹ 0.00</span>
//                 </div>
//                 <div className="flex justify-between font-medium">
//                   <span>Amount Pending</span>
//                   <span>₹ 0.00</span>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="bg-rose-100 shadow-md">
//             <CardContent className="pt-6 space-y-4">
//               <h2 className="text-xl font-bold text-gray-800">Monthly Collection</h2>
//               <div className="space-y-2 text-gray-700">
//                 <div className="flex justify-between font-medium">
//                   <span>Expected collection</span>
//                   <span>₹ 75,000.00</span>
//                 </div>
//                 <div className="flex justify-between font-medium">
//                   <span>Amount Received</span>
//                   <span>₹ 12,222.00</span>
//                 </div>
//                 <div className="flex justify-between font-medium">
//                   <span>Pending collection</span>
//                   <span>₹ 62,778.00</span>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Total Overview Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card className="bg-purple-100 text-center shadow">
//             <CardContent className="pt-6">
//               <h3 className="text-md font-semibold text-gray-600">Total Expected</h3>
//               <p className="text-3xl font-bold text-purple-700">₹ 450,000.00</p>
//             </CardContent>
//           </Card>

//           <Card className="bg-green-100 text-center shadow">
//             <CardContent className="pt-6">
//               <h3 className="text-md font-semibold text-gray-600">Total Received</h3>
//               <p className="text-3xl font-bold text-green-700">₹ 12,222.00</p>
//             </CardContent>
//           </Card>

//           <Card className="bg-pink-100 text-center shadow">
//             <CardContent className="pt-6">
//               <h3 className="text-md font-semibold text-gray-600">Total Pending</h3>
//               <p className="text-3xl font-bold text-pink-700">₹ 437,778.00</p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card className="shadow-sm">
//             <CardContent className="pt-6">
//               <h3 className="text-lg font-bold mb-4">Collection Breakdown (Bar)</h3>
//               <ResponsiveContainer width="100%" height={250}>
//                 <BarChart data={dataSummary}>
//                   <XAxis dataKey="name" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="value" fill="#4f46e5" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </CardContent>
//           </Card>

//           <Card className="shadow-sm">
//             <CardContent className="pt-6">
//               <h3 className="text-lg font-bold mb-4">Collection Snapshot</h3>
//               <div className="flex justify-center items-center">
//                 <img
//                   src="/charts/649b0bbd-c56b-4b39-b50f-550a4fc9b7bb.png"
//                   alt="Collection Chart"
//                   className="rounded-xl max-h-60 object-contain shadow"
//                 />
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </>
//   );
// }
