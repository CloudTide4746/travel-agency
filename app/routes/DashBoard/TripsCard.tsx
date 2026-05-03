import React from 'react'
import {Link} from "react-router";
import {useUIStore} from "~/store/UIstore";

interface Trip {
    $id: string;
    name: string;
    description?: string;
    estimatedPrice: string;
    duration?: number;
    travelStyle?: string;
    interests?: string;
    groupType?: string;
    country: string;
    imageUrls: string[];
    locationCity: string;
    rating?: number;
    status?: string;
}

interface TripsCardProps {
    trips: Trip[]
}

const
    TripsCard = ({trips}: TripsCardProps) => {
        const setCurrentTripID = useUIStore((state) => state.setCurrentTripID);

        if (!trips || trips.length === 0) {
            return (
                <div className="text-center py-12 text-gray-100">
                    <p>暂无行程数据</p>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {trips.map((trip) => {
                    const imageUrl = trip.imageUrls?.[0] || "/assets/images/card-img-1.png";
                    const tags = trip.travelStyle ? [trip.travelStyle] : [];

                    return (
                        <Link
                            key={trip.$id}
                            to={`/trips/${trip.$id}`}
                            className="trip-card block bg-white rounded-2xl overflow-hidden shadow-200 hover:shadow-400 hover:scale-105 transition-all duration-300"
                            onClick={() => setCurrentTripID(trip.$id)}
                        >
                            <div className="relative">
                                <img
                                    src={imageUrl}
                                    alt={trip.name}
                                    className="w-full h-40 object-cover"
                                />
                                {trip.estimatedPrice && (
                                    <span
                                        className="price-pill absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-dark-100 shadow-sm">
                                    ${trip.estimatedPrice}
                                </span>
                                )}
                            </div>

                            <article className="flex flex-col gap-3 p-4">
                                <h2 className="text-sm md:text-base font-semibold text-dark-100 line-clamp-2 min-h-10">
                                    {trip.name}
                                </h2>

                                <figure className="flex items-center gap-2">
                                    <img
                                        src="/assets/icons/location-mark.svg"
                                        alt="location"
                                        className="size-4 text-gray-100"
                                    />
                                    <figcaption className="text-xs md:text-sm text-gray-100 truncate">
                                        {trip.locationCity || trip.country}
                                    </figcaption>
                                </figure>

                                {trip.duration && (
                                    <div className="flex items-center gap-2 text-xs text-gray-100">
                                        <img
                                            src="/assets/icons/calendar.svg"
                                            alt="duration"
                                            className="size-4"
                                        />
                                        <span>{trip.duration} days</span>
                                    </div>
                                )}

                                {tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {tags.slice(0, 2).map((tag, index) => (
                                            <span
                                                key={index}
                                                className="text-xs px-2 py-1 bg-primary-50 text-primary-500 rounded-full"
                                            >
                                            {tag}
                                        </span>
                                        ))}
                                    </div>
                                )}
                            </article>
                        </Link>
                    );
                })}
            </div>
        );
    };

export default TripsCard;