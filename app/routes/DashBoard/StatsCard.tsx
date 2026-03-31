import React from 'react'
import {calculateTrendPercentage, cn} from "~/lib/utils";

// import ''

interface StatsCardProps {
    headerTitle: string,
    total: number,
    lastMonthCount: number
    currentMonthCount: number
}

const StatsCard: React.FC<StatsCardProps> = ({
                                                 headerTitle,
                                                 total,
                                                 lastMonthCount,
                                                 currentMonthCount
                                             }) => {
    const {trend, percentage} = calculateTrendPercentage(currentMonthCount, lastMonthCount)
    const isDecrement = trend === 'decrement'
    return (
        <article className='stats-card rounded-2xl'>
            <h3 className='text-base font-bold'>
                {headerTitle}
            </h3>
            <div className='content flex'>
                <h2 className='flex items-center gap-2'>
                    {total}
                </h2>
                <div className='flex flex-col gap-2'>
                    <figure className='flex flex-row gap-1'>
                        <img src={`/assets/icons/${isDecrement ? 'arrow-down-red.svg' : 'arrow-up-green.svg'}`}
                             alt='arrow' className='size-6'/>
                        <figcaption
                            className={cn('text-base', isDecrement ? "text-red-400" : 'text-green-400')}>
                            {Math.round(percentage)}% {trend}
                        </figcaption>
                    </figure>
                    <p className='text-sm text-slate-400'>
                        {currentMonthCount} this month
                    </p>
                </div>
            </div>
        </article>
    )
}
export default StatsCard
