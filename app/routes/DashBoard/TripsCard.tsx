import React from 'react'
import {Link} from "react-router";
import {cn} from "~/lib/utils";
import {useUIStore} from "~/store/UIstore";


interface TripsProps {
    id: string
    name: string
    location: string,
    imageUrls: string[]
    tags: string[],
    price: string,
}

const TripsCard = ({id, name, location, imageUrls, tags, price}: TripsProps) => {
    // 使用第一张图片，如果没有图片则使用占位图
    const imageUrl = imageUrls?.[0] || "/assets/images/card-img-1.png"
    const setCurrentTripID = useUIStore((state) => state.setCurrentTripID);
    return (
        <Link to={`/trips/${id}`}
              className="trip-card block hover:scale-105 transition-all duration-300 shadow-200 transition"
              onClick={() => setCurrentTripID(id)}
        >
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-[160px] rounded-t-xl object-cover aspect-video"
                />
                {/* 价格标签 */}
                <span className="price-pill absolute top-2.5 right-4">
                    {price}
                </span>
            </div>

            <article className="flex flex-col gap-3 mt-4 pl-[18px] pr-3.5 pb-4">
                {/* 标题 */}
                <h2 className="text-sm md:text-lg font-semibold text-dark-100 line-clamp-2">
                    {name}
                </h2>

                {/* 位置信息 */}
                <figure className="flex items-center gap-2">
                    <img
                        src="/assets/icons/location-mark.svg"
                        alt="location"
                        className="size-4"
                    />
                    <figcaption className="text-xs md:text-sm font-normal text-gray-100">
                        {location}
                    </figcaption>
                </figure>

                {/* 标签 */}
                {tags && tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                        {tags.slice(0, 3).map((tag, index) => (
                            <span
                                key={index}
                                className="text-xs px-2 py-1 bg-primary-50 text-primary-500 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                        {tags.length > 3 && (
                            <span className="text-xs px-2 py-1 text-gray-100">
                                +{tags.length - 3}
                            </span>
                        )}
                    </div>
                )}
            </article>
        </Link>
    )
}
export default TripsCard
