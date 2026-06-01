import React from "react";
import '~/animations.css'
import TripsCard from "~/routes/DashBoard/TripsCard";
import BoardHeader from "~/routes/DashBoard/boardHeader";
import BoardCards from "~/routes/DashBoard/BoardCards";
import TripChart from "~/components/TripChart";
import { SalesChart, CustomerPieChart, TrafficAreaChart, RadarChart, FunnelChart, GaugeChart } from "~/components/charts";
import type {DashboardStats} from "~/index";
import {useQuery} from "@tanstack/react-query";
import {TripServices} from "~/lib/appwrite/services/TripServices";
import {CardSkeleton} from "~/components/Skeleton";

function dashboard() {
    const user = {
        name: "CloudTide",
    }
    const dashboardStats: DashboardStats = {
        totalUsers: 6544,
        usersJoined: {
            lastMonth: 487,
            currentMonth: 897,
        },

        totalTrips: 8974,
        tripsCreated: {
            lastMonth: 487,
            currentMonth: 897,
        },
        userRole: {
            lastMonth: 487,
            currentMonth: 897,
            total: 3541
        }
    }
    const {data, refetch, isLoading} = useQuery(
        ["trips"],
        async () => await TripServices.getAllTrips(),
    )

    return (<div className={"dashboard animate-zoom-in"}>
            <main className="dashboard wrapper">

                <BoardHeader user={user}/>
                <BoardCards dashboardStats={dashboardStats}/>

                {/* Charts Grid */}
                <section className={"mb-6 grid grid-cols-1 lg:grid-cols-2 gap-6"}>
                    <SalesChart />
                    <CustomerPieChart />
                </section>
                <section className={"mb-6 grid grid-cols-1 lg:grid-cols-2 gap-6"}>
                    <TrafficAreaChart />
                    <div className="grid grid-rows-2 gap-6">
                        <FunnelChart height={260} />
                        <GaugeChart value={78} title="Customer Satisfaction" subtitle="NPS Score" height={260} />
                    </div>
                </section>
                <section className={"mb-6"}>
                    <RadarChart height={400} />
                </section>
                <section className={"mb-6"}>
                    <TripChart />
                </section>
                <section className={"container"}>
                    <h1 className={"text-xl font-semibold text-dark-100"}>推荐行程</h1>
                    {isLoading ? (
                        <CardSkeleton count={4}/>
                    ) : (
                        <TripsCard trips={data?.trips || []}/>
                    )}
                </section>
            </main>
        </div>
    );
}

export default dashboard;
