import type {OrderTripPreview} from "./orderTypes";

type TripOrderCardProps = {
    trip: OrderTripPreview;
};

const TripOrderCard = ({trip}: TripOrderCardProps) => {
    return (
        <section className="overflow-hidden rounded-2xl border border-light-400 bg-white shadow-300">
            <div className="grid gap-0 md:grid-cols-[240px_1fr]">
                <div className="h-56 bg-light-300 md:h-full">
                    <img
                        src={trip.imageUrl}
                        alt={trip.name}
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="flex flex-col gap-6 p-5 md:p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                            <div className="flex flex-wrap gap-2">
                                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-100">
                                    {trip.travelStyle}
                                </span>
                                <span className="rounded-full bg-light-300 px-3 py-1 text-xs font-semibold text-dark-100">
                                    {trip.groupType}
                                </span>
                            </div>
                            <h2 className="mt-4 text-2xl font-bold leading-tight text-dark-100">{trip.name}</h2>
                            <p className="mt-2 text-sm font-medium text-gray-700">
                                {trip.locationCity}, {trip.country}
                            </p>
                        </div>

                        <div className="text-left md:text-right">
                            <p className="text-xs font-medium text-gray-500">Price per person</p>
                            <p className="mt-1 text-2xl font-bold text-dark-100">${trip.estimatedPrice}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        <TripStat label="Duration" value={`${trip.duration} days`}/>
                        <TripStat label="Budget" value={trip.budget}/>
                        <TripStat label="Rating" value={`${trip.rating.toFixed(1)} / 5`}/>
                        <TripStat label="Reviews" value={`${trip.reviewCount}`}/>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {trip.interests.map((interest) => (
                            <span
                                key={interest}
                                className="rounded-lg border border-light-400 px-3 py-1.5 text-xs font-medium text-gray-700"
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TripStat = ({label, value}: { label: string; value: string }) => (
    <div className="rounded-xl bg-light-200 px-3 py-3">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-dark-100">{value}</p>
    </div>
);

export default TripOrderCard;
