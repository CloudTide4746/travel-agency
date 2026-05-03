import React, {useEffect, useState} from "react";
import {useParams, Link} from "react-router";
import {TripServices} from "~/lib/appwrite/services/TripServices";
import type {Trip} from "~/index";
import {toast} from "sonner";
import {useNavigate} from "react-router";
import {formatDate} from "~/lib/utils";


const StarIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
);

const ClockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
    </svg>
);

const MapPinIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
    </svg>
);

const WalletIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M22 10H2"/>
        <path d="M6 16h.01"/>
    </svg>
);

const UsersIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
);

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12"/>
    </svg>
);

const XIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
);

const CalendarIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
);

const SunIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/>
        <line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/>
        <line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
);

const LightbulbIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
        <path
            d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.65 4.65 0 0 1 8.91 14"/>
    </svg>
);

const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="19" y1="12" x2="5" y2="12"/>
        <polyline points="12 19 5 12 12 5"/>
    </svg>
);

const ShareIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="18" cy="5" r="3"/>
        <circle cx="6" cy="12" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>
);

const BookmarkIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
);

const DetailTrip = () => {
    const {id} = useParams<{ id: string }>();
    const [trip, setTrip] = useState<Trip | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTrip = async () => {
            if (!id) return;
            try {
                setLoading(true);
                const data = await TripServices.getTrip(id);
                // Parse interests if it's stored as a JSON string
                if (data && typeof data.interests === "string") {
                    try {
                        data.interests = JSON.parse(data.interests);
                    } catch {
                        // Keep as string if JSON parse fails
                    }
                }
                setTrip(data);
            } catch (e: any) {
                setError(e?.message || "Failed to load trip");
                toast.error("Failed to load trip details");
            } finally {
                setLoading(false);
            }
        };
        fetchTrip();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-light-200">
                <div className="flex flex-col items-center gap-4">
                    <div
                        className="w-12 h-12 border-4 border-primary-100 border-t-transparent rounded-full animate-spin"/>
                    <p className="text-dark-200 font-medium">Loading trip details...</p>
                </div>
            </div>
        );
    }

    if (error || !trip) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-light-200">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
                        <XIcon/>
                    </div>
                    <h2 className="text-2xl font-semibold text-dark-100">Trip not found</h2>
                    <p className="text-dark-200">{error || "The trip you're looking for doesn't exist."}</p>
                    <Link
                        to="/"
                        className="button-class text-white px-6 py-3 rounded-xl flex items-center gap-2"
                    >
                        <ArrowLeftIcon/>
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    const rating = trip.rating ?? 0;
    const reviewCount = trip.reviewCount ?? 0;
    const bookmarks = trip.bookmarks ?? 0;

    return (
        <div className="min-h-screen bg-light-200 pb-20">
            {/* Hero Image Gallery */}
            <div className="relative">
                <div className="w-full h-[50vh] md:h-[60vh] overflow-hidden bg-dark-200">
                    {trip.imageUrls && trip.imageUrls.length > 0 ? (
                        <img
                            src={trip.imageUrls[activeImageIndex]}
                            alt={trip.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-dark-400">
                            <span className="text-white/50 text-lg">No image available</span>
                        </div>
                    )}
                </div>

                {/* Image thumbnails */}
                {trip.imageUrls && trip.imageUrls.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {trip.imageUrls.slice(0, 5).map((url, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveImageIndex(index)}
                                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                                    activeImageIndex === index
                                        ? "border-white scale-110"
                                        : "border-white/50 hover:border-white"
                                }`}
                            >
                                <img src={url} alt="" className="w-full h-full object-cover"/>
                            </button>
                        ))}
                    </div>
                )}

                {/* Back button overlay */}
                <div className="absolute top-4 left-4 flex gap-2">
                    <Link
                        to="/"
                        className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                    >
                        <ArrowLeftIcon/>
                    </Link>
                </div>

                {/* Action buttons overlay */}
                <div className="absolute top-4 right-4 flex gap-2">
                    <button
                        className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                        <ShareIcon/>
                    </button>
                    <button
                        className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                        <BookmarkIcon/>
                    </button>
                </div>
            </div>

            <div className="wrapper-md mt-8">
                {/* Header Section */}
                <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8 mb-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span
                                    className="px-3 py-1 bg-primary-100/10 text-primary-100 text-sm font-medium rounded-full">
                                    {trip.travelStyle}
                                </span>
                                <span className="px-3 py-1 bg-light-300 text-dark-100 text-sm font-medium rounded-full">
                                    {trip.groupType}
                                </span>
                            </div>
                            <h1 className="text-2xl md:text-4xl font-bold text-dark-100 mb-3">{trip.name}</h1>
                            <div className="flex items-center gap-4 flex-wrap">
                                <div className="flex items-center gap-1.5 text-dark-100">
                                    <MapPinIcon/>
                                    <span className="font-medium">{trip.locationCity}, {trip.country}</span>
                                </div>
                                {rating > 0 && (
                                    <div className="flex items-center gap-1.5">
                                        <div className="flex text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <StarIcon key={i}/>
                                            ))}
                                        </div>
                                        <span className="font-semibold text-dark-100">{rating.toFixed(1)}</span>
                                        <span className="text-dark-200">({reviewCount} reviews)</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <div className="text-right">
                                <p className="text-sm text-dark-200">Starting from</p>
                                <p className="text-3xl md:text-4xl font-bold text-dark-100">${trip.estimatedPrice}</p>
                            </div>
                            <div className="flex items-center gap-1 text-dark-200 text-sm">
                                <UsersIcon/>
                                <span>{bookmarks} bookmarks</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Info Pills */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl shadow-300 p-4 flex flex-col items-center gap-2 text-center">
                        <div
                            className="w-10 h-10 bg-primary-100/10 rounded-full flex items-center justify-center text-primary-100">
                            <ClockIcon/>
                        </div>
                        <p className="text-sm text-dark-200">Duration</p>
                        <p className="font-semibold text-dark-100">{trip.duration} Days</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-300 p-4 flex flex-col items-center gap-2 text-center">
                        <div
                            className="w-10 h-10 bg-primary-100/10 rounded-full flex items-center justify-center text-primary-100">
                            <WalletIcon/>
                        </div>
                        <p className="text-sm text-dark-200">Budget</p>
                        <p className="font-semibold text-dark-100">{trip.budget}</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-300 p-4 flex flex-col items-center gap-2 text-center">
                        <div
                            className="w-10 h-10 bg-primary-100/10 rounded-full flex items-center justify-center text-primary-100">
                            <UsersIcon/>
                        </div>
                        <p className="text-sm text-dark-200">Group Type</p>
                        <p className="font-semibold text-dark-100">{trip.groupType}</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-300 p-4 flex flex-col items-center gap-2 text-center">
                        <div
                            className="w-10 h-10 bg-primary-100/10 rounded-full flex items-center justify-center text-primary-100">
                            <MapPinIcon/>
                        </div>
                        <p className="text-sm text-dark-200">Country</p>
                        <p className="font-semibold text-dark-100">{trip.country}</p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Description & Details */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {/* Description */}
                        <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-dark-100 mb-4">About This Trip</h2>
                            <p className="text-dark-200 leading-relaxed whitespace-pre-line">
                                {trip.description}
                            </p>
                        </div>

                        {/* Location */}
                        <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-dark-100 mb-4">Location</h2>
                            <div className="flex items-start gap-3 mb-4">
                                <MapPinIcon/>
                                <div>
                                    <p className="font-semibold text-dark-100">{trip.locationCity}</p>
                                    <p className="text-sm text-dark-200">{trip.locationCoordinates}</p>
                                </div>
                            </div>
                            {trip.locationOpenStreetMap && (
                                <a
                                    href={trip.locationOpenStreetMap}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary-100 hover:underline text-sm font-medium mt-2 inline-block"
                                >
                                    View on OpenStreetMap
                                </a>
                            )}
                        </div>

                        {/* Interests/Tags */}
                        <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-dark-100 mb-4">Interests</h2>
                            <div className="flex flex-wrap gap-2">
                                {(Array.isArray(trip.interests) ? trip.interests : trip.interests?.split(",") || []).map((interest: string, index: number) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-light-300 text-dark-100 rounded-full text-sm font-medium"
                                    >
                                        {typeof interest === "string" ? interest.trim() : interest}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Included Services */}
                        {trip.includedServices && trip.includedServices.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h2 className="text-xl font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <span
                                        className="w-8 h-8 bg-success-50 rounded-full flex items-center justify-center text-success-500">
                                        <CheckIcon/>
                                    </span>
                                    Included Services
                                </h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {trip.includedServices.map((service, index) => (
                                        <li key={index} className="flex items-center gap-2 text-dark-200">
                                            <span
                                                className="w-5 h-5 bg-success-50 rounded-full flex items-center justify-center text-success-500 flex-shrink-0">
                                                <CheckIcon/>
                                            </span>
                                            {service}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Excluded Services */}
                        {trip.excludedServices && trip.excludedServices.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h2 className="text-xl font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <span
                                        className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                                        <XIcon/>
                                    </span>
                                    Excluded Services
                                </h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {trip.excludedServices.map((service, index) => (
                                        <li key={index} className="flex items-center gap-2 text-dark-200">
                                            <span
                                                className="w-5 h-5 bg-red-50 rounded-full flex items-center justify-center text-red-500 flex-shrink-0">
                                                <XIcon/>
                                            </span>
                                            {service}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Travel Tips */}
                        {trip.travelTips && trip.travelTips.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h2 className="text-xl font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <span
                                        className="w-8 h-8 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-500">
                                        <LightbulbIcon/>
                                    </span>
                                    Travel Tips
                                </h2>
                                <ul className="flex flex-col gap-3">
                                    {trip.travelTips.map((tip, index) => (
                                        <li key={index} className="flex items-start gap-3 text-dark-200">
                                            <span
                                                className="w-6 h-6 bg-light-300 rounded-full flex items-center justify-center text-dark-100 text-sm font-semibold flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            {tip}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Itinerary */}
                        {trip.itineraryJson && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h2 className="text-xl font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <CalendarIcon/>
                                    Itinerary
                                </h2>
                                <div className="prose prose-sm max-w-none text-dark-200">
                                    <pre
                                        className="whitespace-pre-wrap font-sans text-sm bg-light-300 p-4 rounded-xl overflow-x-auto">
                                        {trip.itineraryJson}
                                    </pre>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="flex flex-col gap-6">
                        {/* Booking Card */}
                        <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                            <div className="flex flex-col gap-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-dark-200">Price per person</span>
                                    <span className="text-2xl font-bold text-dark-100">${trip.estimatedPrice}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-dark-200">Duration</span>
                                    <span className="font-medium text-dark-100">{trip.duration} days</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-dark-200">Budget Level</span>
                                    <span className="font-medium text-dark-100">{trip.budget}</span>
                                </div>
                            </div>

                            {trip.payment_link ? (
                                // <a
                                //     href={trip.payment_link}
                                //     target="_blank"
                                //     rel="noopener noreferrer"
                                //     className="w-full button-class text-white py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2"
                                // >
                                //     Book Now
                                // </a>
                                <button
                                    className="w-full button-class text-white py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2"
                                    onClick={() => {
                                        const id = new Date().getTime().toString();
                                        toast.success("Order created Successfully 订单编号：" + id)
                                        navigate(`/order/${id}`)

                                    }}
                                >
                                    Book Now
                                </button>
                            ) : (
                                <button
                                    className="w-full button-class text-white py-4 rounded-xl text-lg font-semibold opacity-50 cursor-not-allowed"
                                    disabled
                                >
                                    Booking Unavailable
                                </button>
                            )}

                            <p className="text-center text-sm text-dark-200 mt-4">
                                Free cancellation up to 24 hours before the trip
                            </p>
                        </div>

                        {/* Best Time to Visit */}
                        {trip.bestTimeToVisit && trip.bestTimeToVisit.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h3 className="text-lg font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <CalendarIcon/>
                                    Best Time to Visit
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {trip.bestTimeToVisit.map((time, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1.5 bg-primary-50 text-primary-100 rounded-full text-sm font-medium"
                                        >
                                            {time}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Weather Info */}
                        {trip.weatherInfo && trip.weatherInfo.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h3 className="text-lg font-bold text-dark-100 mb-4 flex items-center gap-2">
                                    <SunIcon/>
                                    Weather Information
                                </h3>
                                <div className="flex flex-col gap-2">
                                    {trip.weatherInfo.map((weather, index) => (
                                        <div key={index} className="flex items-center gap-2 text-dark-200 text-sm">
                                            <SunIcon/>
                                            <span>{weather}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Creator Info */}
                        {(trip.creatorName || trip.creatorAvatar) && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h3 className="text-lg font-bold text-dark-100 mb-4">Trip Creator</h3>
                                <div className="flex items-center gap-3">
                                    {trip.creatorAvatar ? (
                                        <img
                                            src={trip.creatorAvatar}
                                            alt={trip.creatorName}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div
                                            className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-white font-bold">
                                            {trip.creatorName?.charAt(0) || "?"}
                                        </div>
                                    )}
                                    <div>
                                        <p className="font-semibold text-dark-100">{trip.creatorName}</p>
                                        <p className="text-sm text-dark-200">Trip Organizer</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Status Badge */}
                        {trip.status && (
                            <div className="bg-white rounded-2xl shadow-300 p-6 md:p-8">
                                <h3 className="text-lg font-bold text-dark-100 mb-2">Status</h3>
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                    trip.status === "active"
                                        ? "bg-success-50 text-success-700"
                                        : "bg-gray-100 text-gray-700"
                                }`}>
                                    {trip.status}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailTrip;