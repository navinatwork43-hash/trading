'use client'
import { Table } from 'antd'
import React, { useState } from 'react'

const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' },
    { title: 'Address', dataIndex: 'address' }
]
const data = [
    { key: 1, name: "Navin Yadav", age: 24, address: "collector collony" },
    { key: 2, name: "shivam viswakarma", age: 22, address: "collector collony" },
    { key: 3, name: "Rohit", age: 23, address: "collector collony" },
    { key: 4, name: "Ranjit", age: 24, address: "collector collony" },

]
function marketDepth() {
    const [selectedRowKeys, setSelectedRowKeys] = useState([])

    function onselectChange(newSelectedRowkey: any) {
        console.log(newSelectedRowkey)
        setSelectedRowKeys(newSelectedRowkey)
    }

    const rowSelection = { selectedRowKeys, onChange: onselectChange }
    return (
        <div>

            <Table
                rowSelection={rowSelection}
                columns={columns}
                dataSource={data}
                pagination={{ pageSize: 5 }}
                className="w-full"
            />
        </div>
    )
}

export default marketDepth