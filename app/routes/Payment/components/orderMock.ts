import type {OrderPriceSummary, OrderTripPreview} from "./orderTypes";

export const orderTripPreview: OrderTripPreview = {
    name: "Tokyo Culture & Food Escape",
    locationCity: "Tokyo",
    country: "Japan",
    imageUrl: "/assets/images/card-img-1.png",
    estimatedPrice: "1280",
    duration: 5,
    budget: "Premium",
    travelStyle: "Cultural",
    groupType: "Small Group",
    rating: 4.8,
    reviewCount: 126,
    interests: ["Food", "Museums", "Local markets"],
    includedServices: [
        "Boutique hotel stay",
        "Airport pickup",
        "Daily guided itinerary",
        "Selected local experiences",
    ],
    bestTimeToVisit: ["Mar - May", "Oct - Nov"],
};

export const orderPriceSummary: OrderPriceSummary = {
    orderId: "ORD-2026-0503",
    travelers: 2,
    pricePerPerson: "1280",
    serviceFee: "48",
    total: "2608",
    paymentStatus: "Unpaid",
};
