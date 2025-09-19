"use client"
import AntdTableWithControls from "@/components/tables/TableRow";
import { HCard } from "@/components/ui/card";
import PageWrapper from "@/components/ui/pagewrapper";
import { Button, Table } from "antd";
import { useState } from "react";
import { IoEyeOutline } from "react-icons/io5";

export default function portfolio() {
    const Cards = [
        { id: 1, name: "Active Clients", img: '/assert/users.png', value: "40,683", color: "#e5e4ff" },
        { id: 2, name: "Total Investment", img: '/assert/rupee.png', value: "1,00,293", up: true, per: "1.3%", info: "Up from yesterday", color: "#fff3d6" },
        { id: 3, name: "Current Value", img: '/assert/dollar.png', value: "8,90,000", up: false, per: "4.3%", info: "Down from yesterday", color: "#fcdcee" },
        { id: 4, name: "Available Funds", img: '/assert/available-fund.png', value: "99,000,000", color: "#caf0f6" },
    ];

    const [data, setData] = useState([
        { key: 1, stock: "TATAPOWER", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 2, stock: "SBIN", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 3, stock: "WIPRO", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 4, stock: "TATASTEEL", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 5, stock: "GAIL", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 6, stock: "SAIL", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 7, stock: "IOC", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 8, stock: "IDFC", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
        { key: 9, stock: "KTKBANK", ltp: "₹106", quantity: 1000, totalInvestment: "₹131,160", currentValue: "₹106,200", pnl: "8.70", netChg: "+19.02 %", dayChg: "-24.95 %" },
    ]);


    const columns = [
        { title: "Sr. No.", dataIndex: "key", key: "key" },
        { title: "Stocks", dataIndex: "stock", key: "stock" },
        { title: "LTP", dataIndex: "ltp", key: "ltp" },
        { title: "Quantity", dataIndex: "quantity", key: "quantity" },
        { title: "Total Investment", dataIndex: "totalInvestment", key: "totalInvestment" },
        { title: "Current Value", dataIndex: "currentValue", key: "currentValue" },
        { title: "P&L", dataIndex: "pnl", key: "pnl" },
        { title: "Net chg.", dataIndex: "netChg", key: "netChg" },
        { title: "Day chg.", dataIndex: "dayChg", key: "dayChg" },
        {
            title: "Actions",
            key: "actions",
            render: (_: any, record: any) => (
                <span className="flex items-center gap-2 font-bold">
                    <button className="bg-blue-600 text-white py-1 px-6 rounded-xl">
                        <IoEyeOutline className="text-lg" />
                    </button>
                    <button className="bg-green-600 text-white py-1 px-6 rounded-xl">B</button>
                    <button className="bg-red-600 text-white py-1 px-6 rounded-xl">S</button>
                    <button className="bg-red-900 text-white py-1 px-6 rounded-xl">K</button>
                </span>
            )
        }
    ];

    return (
        <PageWrapper>
            <h2 className="font-[700] text-[32px] mb-8">Portfolio(20)</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                {Cards.map((card) => (
                    <HCard key={card.id} name={card.name} src={card.img} value={card.value} per={card?.per} info={card?.info} color={card?.color} />
                ))}
            </div>

            <Table
                columns={columns}
                dataSource={data}
                pagination={{ pageSize: 5 }}
                className="w-full"
            />
        </PageWrapper>
    );
}
