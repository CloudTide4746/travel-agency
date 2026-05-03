export type OrderTripPreview = {
    name: string;
    locationCity: string;
    country: string;
    imageUrl: string;
    estimatedPrice: string;
    duration: number;
    budget: string;
    travelStyle: string;
    groupType: string;
    rating: number;
    reviewCount: number;
    interests: string[];
    includedServices: string[];
    bestTimeToVisit: string[];
};

export type OrderPriceSummary = {
    orderId: string;
    travelers: number;
    pricePerPerson: string;
    serviceFee: string;
    total: string;
    paymentStatus: "Unpaid" | "Paid" | "Pending";
};
