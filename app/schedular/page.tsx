'use client'
import PageWrapper from '@/components/ui/pagewrapper'
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Input, Select } from 'antd'
import { Option } from 'antd/es/mentions'
import { PlusIcon, Table } from 'lucide-react'
import * as XLSX from 'xlsx'
import React, { useState } from 'react'

export default function Schedular() {

    const columns = [
        {
            "title": "Exch",
            "dataIndex": "exch"
        },
        {
            "title": "Symbol",
            "dataIndex": "symbol"
        },
        {
            "title": "Name",
            "dataIndex": "name"
        },
        {
            "title": "Tran Type",
            "dataIndex": "tran_type"
        },
        {
            "title": "Sch Type",
            "dataIndex": "sch_type"
        },
        {
            "title": "No. of Orders",
            "dataIndex": "no_of_orders"
        },
        {
            "title": "Exe Orders",
            "dataIndex": "exe_orders"
        },
        {
            "title": "Price",
            "dataIndex": "price"
        },
        {
            "title": "Variety",
            "dataIndex": "variety"
        },
        {
            "title": "Status",
            "dataIndex": "status"
        }
    ]
    const data = [
        {
            exchange: "BSE",
            symbol: "HISARMETAL",
            name: "Shivam",
            order_type: "BUY",
            time: "TIME",
            quantity: 100,
            traded_quantity: 30,
            price: 128.8,
            status: "NORMAL"
        },
        {
            exchange: "BSE",
            symbol: "HISARMETAL",
            name: "Rohit",
            order_type: "SELL",
            time: "TIME",
            quantity: 100,
            traded_quantity: 30,
            price: 128.8,
            status: "Cancelled"
        },
    ]
    return (
        <PageWrapper>
            <div className='flex justify-between'>
                <h2 className="font-[700] text-[32px] mb-8">Schedular</h2>
                <Button className='!text-xl !px-4' type='primary' icon={<PlusIcon />}>CREATE</Button>
            </div>

            <div>


            </div>
        </PageWrapper>
    )
}