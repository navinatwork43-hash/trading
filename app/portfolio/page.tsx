import AntdTableWithControls from "@/components/tables/TableRow";
import { HCard } from "@/components/ui/card";
import PageWrapper from "@/components/ui/pagewrapper";

export default function portfolio() {
    const Cards = [
        {
            id: 1,
            name: "Active Clients",
            img: '/assert/users.png',
            value: "40,683",
            color: "#e5e4ff"
        },
        {
            id: 2,
            name: "Total Investment",
            img: '/assert/rupee.png',
            value: "1,00,293",
            up: true,
            per: "1.3%",
            info: "Up from yesterday",
            color: "#fff3d6"
        },
        {
            id: 3,
            name: "Current Value",
            img: '/assert/dollar.png',
            value: "8,90,000",
            up: false,
            per: "4.3%",
            info: "Down from yesterday",
            color: "#fcdcee"
        },
        {
            id: 4,
            name: "Available Funds",
            img: '/assert/available-fund.png',
            value: "99,000,000",
            color: "#caf0f6",
        },
    ]
    return (
        <PageWrapper> <h2 className="font-[700] text-[32px] mb-8">Portfolio(20)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                {Cards.map((card, i) => (
                    <HCard key={card.id} name={card.name} src={card.img} value={card.value} per={card?.per} info={card?.info} color={card?.color} />
                ))}
            </div>
            <AntdTableWithControls />
        </PageWrapper>
    )
}