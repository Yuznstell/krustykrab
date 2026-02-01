"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
    { name: "Mon", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Tue", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Wed", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Thu", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Fri", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Sat", total: Math.floor(Math.random() * 500000) + 100000 },
    { name: "Sun", total: Math.floor(Math.random() * 500000) + 100000 },
];

export function OverviewChart() {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `Rp${value / 1000}k`}
                />
                <Bar dataKey="total" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
}
