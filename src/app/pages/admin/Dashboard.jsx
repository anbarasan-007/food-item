import React from 'react';
export default function Dashboard() {
    return (<div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
                    <p className="text-4xl font-bold mt-2">$24,680</p>
                    <span className="text-green-500 text-sm font-medium mt-2 inline-block">+2.5% vs last month</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Active Orders</h3>
                    <p className="text-4xl font-bold mt-2">12</p>
                    <span className="text-yellow-500 text-sm font-medium mt-2 inline-block">Pending processing</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Total Customers</h3>
                    <p className="text-4xl font-bold mt-2">1,245</p>
                    <span className="text-green-500 text-sm font-medium mt-2 inline-block">+12% vs last month</span>
                </div>
            </div>
        </div>);
}
