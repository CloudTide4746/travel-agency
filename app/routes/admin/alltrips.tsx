import React from 'react'
import {Header} from "@/components";


function Alltrips() {
    const user = {
        name: "CloudTide",
    }
    return (
        <div>
            <Header title={`Welcome ${user.name} 👋🏻`}
                    description={"实时跟踪活动，趋势，以及受欢迎的景点"}
            />
        </div>
    )
}

export default Alltrips