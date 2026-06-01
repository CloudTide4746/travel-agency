declare interface UserData {
    name: string;
    email: string;
    itineraryCreated: number | string;
    status: "user" | "admin";
}


declare interface Country {
    name: string;
    coordinates: [number, number];
    value: string;
    openStreetMap?: string;
}

declare interface DropdownItem {
    name: string;
}

declare interface SelectProps {
    data: Country[] | DropdownItem[];
    onValueChange: (value: string) => void;
    id: string;
    label: string;
    placeholder: string;
}

declare interface PillProps {
    text: string;
    bgColor?: string;
    textColor?: string;
}

declare interface Trip {
    $id: string;
    $createdAt?: string;
    $updatedAt?: string;
    name: string;
    description: string;
    estimatedPrice: string;
    duration: number;
    budget: string;
    travelStyle: string;
    interests: string;
    groupType: string;
    country: string;
    imageUrls: string[];
    bestTimeToVisit: string[];
    weatherInfo: string[];
    locationCity: string;
    locationCoordinates: string;
    locationOpenStreetMap?: string;
    payment_link?: string;
    itineraryJson?: string;
    rating?: number;
    reviewCount?: number;
    bookmarks?: number;
    includedServices?: string[];
    excludedServices?: string[];
    travelTips?: string[];
    creatorName?: string;
    creatorAvatar?: string;
    tripCreatedAt?: string;
    tripUpdatedAt?: string;
    status?: string;
}

declare interface TripCardProps {
    $id: string;
    name: string;
    locationCity: string;
    imageUrls: string[];
    tags: string[];
    price: string;
}

declare interface StatsCard {
    headerTitle: string;
    total: number;
    lastMonthCount: number;
    currentMonthCount: number;
}

declare interface TrendResult {
    trend: "increment" | "decrement" | "no change";
    percentage: number;
}

declare interface User {
    $id: string
    $createdAt?: string
    $updatedAt?: string
    accountID: string
    name: string
    email: string
    role: "user" | "admin"
    joinedAt: string
}

declare type UserStatus = "loggedIn" | "loggedOut"

declare interface DashboardStats {
    totalUsers: number,
    usersJoined: {
        currentMonth: number;
        lastMonth: number;
    },
    userRole: {
        total: number;
        currentMonth: number;
        lastMonth: number;
    },
    totalTrips: number,
    tripsCreated: {
        currentMonth: number;
        lastMonth: number;
    },
}

declare interface CreateTripResponse {
    id?: string;
}

declare interface DestinationProps {
    containerClass?: string;
    bigCard?: boolean;
    activityCount: number;
    rating: number;
    bgImage: string;
    title: string;
}

type GetAllTripsResponse = {
    allTrips: Models.Document[];
    total: number;
};

declare interface UsersItineraryCount {
    imageUrl: string;
    name: string;
    count: number;
}

declare interface TripsInterest {
    imageUrl: string;
    name: string;
    interest: string;
}

declare interface InfoPillProps {
    text: string;
    image: string;
}

declare interface TripFormData {
    name: string;
    description: string;
    country: string;
    travelStyle: string;
    interests: string;
    budget: string;
    duration: number;
    groupType: string;
    locationCity: string;
    locationCoordinates: string;
    imageUrls: string[];
    estimatedPrice: string;
}

declare interface Customer {
    $id: string;
    $createdAt?: string;
    $updatedAt?: string;
    name: string;
    email: string;
    phone: string;
    country: string;
    status: "active" | "inactive";
    totalBookings: number;
    totalSpent: number;
}
