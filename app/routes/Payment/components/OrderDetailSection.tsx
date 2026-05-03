import type {ReactNode} from "react";
import type {OrderTripPreview} from "./orderTypes";

type OrderDetailSectionProps = {
    trip: OrderTripPreview;
};

const OrderDetailSection = ({trip}: OrderDetailSectionProps) => {
    return (
        <section className="rounded-2xl border border-light-400 bg-white p-5 shadow-300 md:p-6">
            <div className="flex flex-col gap-2 border-b border-light-400 pb-5">
                <p className="text-sm font-semibold text-primary-100">Order detail</p>
                <h2 className="text-xl font-bold text-dark-100">What this order includes</h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
                <DetailGroup title="Trip essentials">
                    <DetailRow label="Destination" value={`${trip.locationCity}, ${trip.country}`}/>
                    <DetailRow label="Duration" value={`${trip.duration} days`}/>
                    <DetailRow label="Travel style" value={trip.travelStyle}/>
                    <DetailRow label="Group type" value={trip.groupType}/>
                </DetailGroup>

                <DetailGroup title="Best time to go">
                    <div className="flex flex-wrap gap-2">
                        {trip.bestTimeToVisit.map((time) => (
                            <span
                                key={time}
                                className="rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy-500"
                            >
                                {time}
                            </span>
                        ))}
                    </div>
                </DetailGroup>
            </div>

            <div className="mt-6 rounded-xl bg-light-200 p-4">
                <h3 className="text-sm font-bold text-dark-100">Included highlights</h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                    {trip.includedServices.map((service) => (
                        <li key={service} className="flex items-start gap-3 text-sm font-medium text-gray-700">
                            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-50 text-success-700">
                                <CheckIcon/>
                            </span>
                            <span>{service}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                <PlaceholderPanel title="Traveler information" lines={["Contact name", "Phone number", "Travel date"]}/>
                <PlaceholderPanel title="Payment method" lines={["Card or wallet", "Billing details", "Receipt email"]}/>
            </div>
        </section>
    );
};

const DetailGroup = ({title, children}: { title: string; children: ReactNode }) => (
    <div className="rounded-xl border border-light-400 p-4">
        <h3 className="text-sm font-bold text-dark-100">{title}</h3>
        <div className="mt-4 flex flex-col gap-3">{children}</div>
    </div>
);

const DetailRow = ({label, value}: { label: string; value: string }) => (
    <div className="flex items-center justify-between gap-4 text-sm">
        <span className="text-gray-500">{label}</span>
        <span className="text-right font-semibold text-dark-100">{value}</span>
    </div>
);

const PlaceholderPanel = ({title, lines}: { title: string; lines: string[] }) => (
    <div className="rounded-xl border border-dashed border-light-400 p-4">
        <h3 className="text-sm font-bold text-dark-100">{title}</h3>
        <div className="mt-4 flex flex-col gap-2">
            {lines.map((line) => (
                <div key={line} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500">{line}</span>
                    <span className="h-2 w-24 rounded-full bg-light-400"/>
                </div>
            ))}
        </div>
    </div>
);

const CheckIcon = () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <polyline points="20 6 9 17 4 12"/>
    </svg>
);

export default OrderDetailSection;
