import React, {useState} from "react";
import "../../app.css";
import {Outlet} from "react-router";
import NavItems from "~/components/NavItems";
import MobileSidebar from "~/components/MobileSidebar";
import {useQuery, useMutation, useQueryClient, QueryClient, QueryClientProvider} from "@tanstack/react-query";


function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const queryClient = useQueryClient();

    return (
        <div className="admin-layout flex min-h-screen bg-light-200">
            {/* 桌面端侧边栏 */}
            <aside className="w-[280px] hidden lg:block bg-white border-r border-gray-100 h-screen sticky top-0">
                <NavItems/>
            </aside>

            <MobileSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
                <header
                    className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-100 sticky top-0 z-30">
                    <div className="flex items-center gap-2">
                        <img src="/assets/icons/logo.svg" alt="logo" className="size-8"/>
                        <span className="font-bold text-dark-100">Travel Agency</span>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition"
                    >
                        <img src="/assets/icons/menu.svg" alt="menu" className="size-6"/>
                    </button>
                </header>

                {/* 页面内容 */}
                <section className="p-4 md:p-8 lg:p-10">

                    <Outlet/>

                </section>
            </main>
        </div>
    );
}

export default AdminLayout;
