"use client";
import React, { useState } from "react";
import { Table, Input, Button, Select } from "antd";
import { DownloadOutlined, SearchOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";

const { Option } = Select;



export default function AntdTableWithControls() {


    return (
        <div className="w-full p-4">
            <div className="flex justify-between items-center mb-4 gap-2">
                <div className="flex bg-white rounded-lg py-1 w-[345px]">

                    <SearchOutlined />
                    <Input
                        placeholder="Search"
                        className="!outline-none !border-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <Select
                    placeholder="Filter by role"
                    allowClear
                    className="w-[150px]"
                    onChange={(value) => setFilterRole(value)}
                >
                    <Option value="TATAPOWER">TATAPOWER</Option>
                    <Option value="SBIN">SBIN</Option>
                </Select>

                <Button type="primary" icon={<DownloadOutlined />} onClick={handleDownload}>
                    Download
                </Button>
            </div>

            <Table
                columns={ }
                dataSource={ }
                pagination={{ pageSize: 5 }}
                className="w-full"
            />
        </div>
    );
}
