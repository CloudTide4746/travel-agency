import React from "react";
import {Header, LoginModal, StatsCard, TripsCard} from "@/components";
import {allTrips, type TripData} from "~/constants";
import '@/app/animations.css'
import {useUIStore} from "~/store/UIstore";
import BoardHeader from "@/components/dashboard/boardHeader";
import BoardCards from "@/components/dashboard/BoardCards";
import type {DashboardStats} from "@/app";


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
    const setIsLoginOpen = useUIStore((state) => state.setIsLoginOpen)
    const IsLoginOpen = useUIStore((state) => state.isLoginOpen)
    return (<div className={"dashboard animate-zoom-in"}>

            <LoginModal/>
            <main className="dashboard wrapper">

                <BoardHeader user={user} setIsLoginOpen={setIsLoginOpen} IsLoginOpen={IsLoginOpen}/>
                <BoardCards dashboardStats={dashboardStats}/>
                <section className={"container"}>
                    <h1 className={"text-xl font-semibold "}>
                        <div className={'trip-grid '}>
                            {
                                allTrips.slice(0, 3).map((trip: TripData) =>
                                    (
                                        <TripsCard
                                            key={trip.id}
                                            id={trip.id}
                                            name={trip.destination}
                                            location={trip.country}
                                            imageUrls={[trip.image]}
                                            tags={[trip.travelStyle, trip.interest]}
                                            price={trip.budget}
                                        ></TripsCard>
                                    ))
                            }

                        </div>

                    </h1>

                </section>


            </main>
        </div>
    );
}

export default dashboard;
