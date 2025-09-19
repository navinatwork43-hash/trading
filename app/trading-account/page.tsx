'use client'
import { HCard } from '@/components/ui/card';
import PageWrapper from '@/components/ui/pagewrapper'
import { Table } from 'antd';
import React, { useState } from 'react'
import { FaRegEdit } from 'react-icons/fa';
import { IoEyeOutline } from 'react-icons/io5';
import { RiDeleteBin5Line } from 'react-icons/ri';

function tradingAccount() {
    const Cards = [
        {
            id: 1, name: "Total Client", img: '/assert/susers.png',
            color: "#F1F6B9", value: "100",
        },
        { id: 2, name: "Active Clients", img: '/assert/users.png', value: "70", color: "#e5e4ff" },
        { id: 3, name: "Available Funds", img: '/assert/rupee.png', value: "1,00,293", color: "#fff3d6" },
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
                    <button className="bg-blue-600 text-white py-1 px-2 rounded-lg">
                        <IoEyeOutline className="text-sm" />
                    </button>
                    <button className="bg-green-600 text-white py-1 px-2 rounded-lg opacity-70"><FaRegEdit /> </button>
                    <button className="bg-red-600 text-white py-1 px-2 rounded-lg"><RiDeleteBin5Line /></button>
                </span>
            )
        }
    ];
    return (
        <PageWrapper>
            <h2 className="font-[700] text-[32px] mb-8">
                Trading Account
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                {Cards.map((card) => (
                    <HCard key={card.id} name={card.name} src={card.img} color={card?.color} value={card?.value} />
                ))}
            </div>

            <Table
                columns={columns}
                dataSource={data}
                pagination={{ pageSize: 5 }}
                className="w-full"
            />
        </PageWrapper>
    )
}

export default tradingAccount