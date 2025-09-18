// components/PageWrapper.tsx
import { ReactNode } from "react";

export default function PageWrapper({ children }: { children: ReactNode }) {
    return (
        <div className="h-[calc(100vh-70px)] overflow-x-scroll p-[30px] text-black bg-[#f0f3f5] w-full">
            {children}
        </div>
    );
}
