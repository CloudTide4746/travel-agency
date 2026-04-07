import React from "react";
import {allTrips, type TripData} from "~/constants";
import '~/animations.css'
import TripsCard from "~/routes/DashBoard/TripsCard";
import BoardHeader from "~/routes/DashBoard/boardHeader";
import BoardCards from "~/routes/DashBoard/BoardCards";
import type {DashboardStats} from "~/index";
import {useQuery} from "@tanstack/react-query";
import {TripServices} from "~/lib/appwrite/services/TripServices";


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


    return (<div className={"dashboard animate-zoom-in"}>
            <main className="dashboard wrapper">

                <BoardHeader user={user}/>
                <BoardCards dashboardStats={dashboardStats}/>
                <section className={"container"}>
                    <h1 className={"text-xl font-semibold text-dark-100"}>推荐行程</h1>
                </section>
            </main>
        </div>
    );
}

export default dashboard;
