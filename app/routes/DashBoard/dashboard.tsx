import React from "react";
import {mockTrips} from "~/constants";
import '~/animations.css'
import TripsCard from "~/routes/DashBoard/TripsCard";
import BoardHeader from "~/routes/DashBoard/boardHeader";
import BoardCards from "~/routes/DashBoard/BoardCards";
import type {DashboardStats} from "~/index";
import {useQuery} from "@tanstack/react-query";
import {TripServices} from "~/lib/appwrite/services/TripServices";
import {Skeleton} from "boneyard-js/react";
import type {ResponsiveBones} from "boneyard-js";

const dashboardTripsSkeletonBones = {
    breakpoints: {
        375: {
            name: "dashboard-trips",
            viewportWidth: 375,
            width: 343,
            height: 1088,
            bones: [
                [0, 0, 100, 160, 20],
                [5.25, 188, 66, 20, 6],
                [5.25, 232, 42, 16, 6],
                [5.25, 264, 28, 16, 6],
                [5.25, 300, 22, 24, 999],
                [0, 348, 100, 160, 20],
                [5.25, 536, 66, 20, 6],
                [5.25, 580, 42, 16, 6],
                [5.25, 612, 28, 16, 6],
                [5.25, 648, 22, 24, 999],
                [0, 696, 100, 160, 20],
                [5.25, 884, 66, 20, 6],
                [5.25, 928, 42, 16, 6],
                [5.25, 960, 28, 16, 6],
                [5.25, 996, 22, 24, 999],
            ],
        },
        768: {
            name: "dashboard-trips",
            viewportWidth: 768,
            width: 704,
            height: 672,
            bones: [
                [0, 0, 47.7, 160, 20],
                [2.56, 188, 31, 20, 6],
                [2.56, 232, 20, 16, 6],
                [2.56, 264, 13, 16, 6],
                [2.56, 300, 11, 24, 999],
                [52.3, 0, 47.7, 160, 20],
                [54.85, 188, 31, 20, 6],
                [54.85, 232, 20, 16, 6],
                [54.85, 264, 13, 16, 6],
                [54.85, 300, 11, 24, 999],
                [0, 348, 47.7, 160, 20],
                [2.56, 536, 31, 20, 6],
                [2.56, 580, 20, 16, 6],
                [2.56, 612, 13, 16, 6],
                [2.56, 648, 11, 24, 999],
            ],
        },
        1280: {
            name: "dashboard-trips",
            viewportWidth: 1280,
            width: 1216,
            height: 324,
            bones: [
                [0, 0, 23.52, 160, 20],
                [1.48, 188, 15.8, 20, 6],
                [1.48, 232, 10.2, 16, 6],
                [1.48, 264, 6.9, 16, 6],
                [1.48, 300, 6.4, 24, 999],
                [25.49, 0, 23.52, 160, 20],
                [26.97, 188, 15.8, 20, 6],
                [26.97, 232, 10.2, 16, 6],
                [26.97, 264, 6.9, 16, 6],
                [26.97, 300, 6.4, 24, 999],
                [50.99, 0, 23.52, 160, 20],
                [52.47, 188, 15.8, 20, 6],
                [52.47, 232, 10.2, 16, 6],
                [52.47, 264, 6.9, 16, 6],
                [52.47, 300, 6.4, 24, 999],
                [76.48, 0, 23.52, 160, 20],
                [77.96, 188, 15.8, 20, 6],
                [77.96, 232, 10.2, 16, 6],
                [77.96, 264, 6.9, 16, 6],
                [77.96, 300, 6.4, 24, 999],
            ],
        },
    },
} satisfies ResponsiveBones;

const dashboardTripsFixture = [...mockTrips, mockTrips[0]];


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
                <section className={"container"}>
                    <h1 className={"text-xl font-semibold text-dark-100"}>推荐行程</h1>
                    <Skeleton
                        name="dashboard-trips"
                        loading={isLoading}
                        initialBones={dashboardTripsSkeletonBones}
                        fixture={<TripsCard trips={dashboardTripsFixture}/>}
                        animate="shimmer"
                        color="#eaecf0"
                    >
                        <TripsCard trips={isLoading ? dashboardTripsFixture : data?.trips || []}/>
                    </Skeleton>
                </section>
            </main>
        </div>
    );
}

export default dashboard;
