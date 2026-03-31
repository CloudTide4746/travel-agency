import React from 'react'
import StatsCard from "~/routes/DashBoard/StatsCard";
import type {DashboardStats} from "~/index";


function BoardCards({dashboardStats}: {dashboardStats: DashboardStats}) {
    return (
        <section className={"flex flex-col gap-6"}>
            <div className="grid grid-cols-1 md:grid-cols-3">
                <StatsCard
                    headerTitle="今日活跃用户"
                    total={dashboardStats.totalUsers}
                    currentMonthCount={dashboardStats.usersJoined.currentMonth}
                    lastMonthCount={dashboardStats.usersJoined.lastMonth}

                />
                <StatsCard
                    headerTitle="总订单数量"
                    total={dashboardStats.userRole.total}
                    currentMonthCount={dashboardStats.userRole.currentMonth}
                    lastMonthCount={dashboardStats.userRole.lastMonth}
                />

            </div>
        </section>
    )
}

export default BoardCards
