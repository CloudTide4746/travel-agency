import React from "react";
import {Header} from "@/components";

function dashboard() {
    const user = {
        name: "CloudTide",
    }
    return (
        <main className="dashboard wrapper">
            <Header title={`Welcome ${user.name} 👋🏻`}
                    description={"实时跟踪活动，趋势，以及受欢迎的景点"}
            />

        </main>
    );
}

export default dashboard;
