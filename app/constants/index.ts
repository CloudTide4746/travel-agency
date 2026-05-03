import type {TripFormData} from "@/app";

interface AxisModel {
    valueType?: string;
    title?: string;
    minimum?: number;
    maximum?: number;
    interval?: number;
    majorGridLines?: { width: number };
}

export interface TripData {
    id: string;
    destination: string;
    country: string;
    image: string;
    travelStyle: string;
    interest: string;
    budget: string;
    duration: number;
    groupType: string;
    createdAt: string;
    user: {
        name: string;
        avatar: string;
    };
    status: "completed" | "pending" | "in-progress";
}

export const allTrips: TripData[] = [
    {
        id: "1",
        destination: "Tokyo",
        country: "Japan",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
        travelStyle: "Cultural",
        interest: "Historical Sites",
        budget: "Mid-range",
        duration: 7,
        groupType: "Couple",
        createdAt: "2024-01-15",
        user: {
            name: "Alice Chen",
            avatar: "https://i.pravatar.cc/150?u=alice",
        },
        status: "completed",
    },
    {
        id: "2",
        destination: "Paris",
        country: "France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
        travelStyle: "Luxury",
        interest: "Museums & Art",
        budget: "Premium",
        duration: 5,
        groupType: "Solo",
        createdAt: "2024-01-20",
        user: {
            name: "Bob Smith",
            avatar: "https://i.pravatar.cc/150?u=bob",
        },
        status: "in-progress",
    },
    {
        id: "3",
        destination: "Bali",
        country: "Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
        travelStyle: "Relaxed",
        interest: "Beaches & Water Activities",
        budget: "Budget",
        duration: 10,
        groupType: "Family",
        createdAt: "2024-02-01",
        user: {
            name: "Carol White",
            avatar: "https://i.pravatar.cc/150?u=carol",
        },
        status: "completed",
    },
    {
        id: "4",
        destination: "New York",
        country: "USA",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
        travelStyle: "City Exploration",
        interest: "Nightlife & Bars",
        budget: "Luxury",
        duration: 6,
        groupType: "Friends",
        createdAt: "2024-02-10",
        user: {
            name: "David Lee",
            avatar: "https://i.pravatar.cc/150?u=david",
        },
        status: "pending",
    },
    {
        id: "5",
        destination: "Swiss Alps",
        country: "Switzerland",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400",
        travelStyle: "Adventure",
        interest: "Hiking & Nature Walks",
        budget: "Premium",
        duration: 8,
        groupType: "Couple",
        createdAt: "2024-02-15",
        user: {
            name: "Emma Wilson",
            avatar: "https://i.pravatar.cc/150?u=emma",
        },
        status: "completed",
    },
    {
        id: "6",
        destination: "Rome",
        country: "Italy",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400",
        travelStyle: "Cultural",
        interest: "Historical Sites",
        budget: "Mid-range",
        duration: 6,
        groupType: "Family",
        createdAt: "2024-02-20",
        user: {
            name: "Frank Brown",
            avatar: "https://i.pravatar.cc/150?u=frank",
        },
        status: "in-progress",
    },
    {
        id: "7",
        destination: "Sydney",
        country: "Australia",
        image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400",
        travelStyle: "Nature & Outdoors",
        interest: "Beaches & Water Activities",
        budget: "Luxury",
        duration: 9,
        groupType: "Solo",
        createdAt: "2024-03-01",
        user: {
            name: "Grace Taylor",
            avatar: "https://i.pravatar.cc/150?u=grace",
        },
        status: "completed",
    },
    {
        id: "8",
        destination: "Barcelona",
        country: "Spain",
        image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400",
        travelStyle: "City Exploration",
        interest: "Photography Spots",
        budget: "Mid-range",
        duration: 5,
        groupType: "Friends",
        createdAt: "2024-03-05",
        user: {
            name: "Henry Martinez",
            avatar: "https://i.pravatar.cc/150?u=henry",
        },
        status: "pending",
    },
];

export const sidebarItems = [
    {
        id: 1,
        icon: "/assets/icons/home.svg",
        label: "Dashboard",
        href: "/",
    },
    {
        id: 3,
        icon: "/assets/icons/users.svg",
        label: "All Users",
        href: "/allusers",
    },
    {
        id: 4,
        icon: "/assets/icons/itinerary.svg",
        label: "AI Trips",
        href: "/AItrips",
    },
];

export const chartOneData: object[] = [
    {
        x: "Jan",
        y1: 0.5,
        y2: 1.5,
        y3: 0.7,
    },
    {
        x: "Feb",
        y1: 0.8,
        y2: 1.2,
        y3: 0.9,
    },
    {
        x: "Mar",
        y1: 1.2,
        y2: 1.8,
        y3: 1.5,
    },
    {
        x: "Apr",
        y1: 1.5,
        y2: 2.0,
        y3: 1.8,
    },
    {
        x: "May",
        y1: 1.8,
        y2: 2.5,
        y3: 2.0,
    },
    {
        x: "Jun",
        y1: 2.0,
        y2: 2.8,
        y3: 2.5,
    },
];

export const travelStyles = [
    "Relaxed",
    "Luxury",
    "Adventure",
    "Cultural",
    "Nature & Outdoors",
    "City Exploration",
];

export const interests = [
    "Food & Culinary",
    "Historical Sites",
    "Hiking & Nature Walks",
    "Beaches & Water Activities",
    "Museums & Art",
    "Nightlife & Bars",
    "Photography Spots",
    "Shopping",
    "Local Experiences",
];

export const budgetOptions = ["Budget", "Mid-range", "Luxury", "Premium"];

export const groupTypes = ["Solo", "Couple", "Family", "Friends", "Business"];

export const footers = ["Terms & Condition", "Privacy Policy"];

export const selectItems = [
    "groupType",
    "travelStyle",
    "interest",
    "budget",
] as (keyof TripFormData)[];

export const comboBoxItems = {
    groupType: groupTypes,
    travelStyle: travelStyles,
    interest: interests,
    budget: budgetOptions,
} as Record<keyof TripFormData, string[]>;

export const userXAxis: AxisModel = {valueType: "Category", title: "Day"};
export const useryAxis: AxisModel = {
    minimum: 0,
    maximum: 10,
    interval: 2,
    title: "Count",
};

export const tripXAxis: AxisModel = {
    valueType: "Category",
    title: "Travel Styles",
    majorGridLines: {width: 0},
};

export const tripyAxis: AxisModel = {
    minimum: 0,
    maximum: 10,
    interval: 2,
    title: "Count",
};

export const CONFETTI_SETTINGS = {
    particleCount: 200, // Number of confetti pieces
    spread: 60, // Spread of the confetti burst
    colors: ["#ff0", "#ff7f00", "#ff0044", "#4c94f4", "#f4f4f4"], // Confetti colors
    decay: 0.95, // Gravity decay of the confetti
};

export const LEFT_CONFETTI = {
    ...CONFETTI_SETTINGS,
    angle: 45, // Direction of the confetti burst (90 degrees is top)
    origin: {x: 0, y: 1}, // Center of the screen
};

export const RIGHT_CONFETTI = {
    ...CONFETTI_SETTINGS,
    angle: 135,
    origin: {x: 1, y: 1},
};

export const UnSplashBase = "https://api.unsplash.com/"

// Mock trips matching database schema
export const mockTrips = [
    {
        $id: "trip-001",
        name: "Tokyo 7-Day Cultural Journey",
        description: "Experience the perfect blend of ancient traditions and modern innovation in Japan's bustling capital. From historic temples to neon-lit streets.",
        estimatedPrice: "2,500",
        duration: 7,
        budget: "Mid-range",
        travelStyle: "Cultural",
        interests: "Historical Sites,Museums,Food & Culinary",
        groupType: "Couple",
        country: "Japan",
        imageUrls: [
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800",
            "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800",
        ],
        bestTimeToVisit: ["March to May", "September to November"],
        weatherInfo: ["Mild springs", "Humid summers", "Cold winters"],
        locationCity: "Tokyo",
        locationCoordinates: "35.6762,139.6503",
        locationOpenStreetMap: "https://www.openstreetmap.org/node/1",
        payment_link: "",
        itineraryJson: JSON.stringify([
            {day: 1, location: "Shibuya", activities: [{time: "09:00", description: "Shibuya Crossing"}, {time: "12:00", description: "Lunch at local ramen shop"}]},
            {day: 2, location: "Asakusa", activities: [{time: "10:00", description: "Senso-ji Temple"}, {time: "14:00", description: "Tokyo Skytree"}]},
        ]),
        rating: 4.8,
        reviewCount: 234,
        bookmarks: 89,
        includedServices: ["Airport Pickup", "Hotel", "Daily Breakfast", "Local Guide"],
        excludedServices: ["International Flights", "Travel Insurance", "Personal Expenses"],
        travelTips: ["Carry cash", "Respect temple customs", "Learn basic Japanese phrases"],
        creatorName: "Emma Wilson",
        creatorAvatar: "https://i.pravatar.cc/150?u=emma",
        tripCreatedAt: "2024-03-01",
        tripUpdatedAt: "2024-03-15",
        status: "published",
    },
    {
        $id: "trip-002",
        name: "Bali Island Paradise",
        description: "Unwind in Bali's stunning beaches, terraced rice paddies, and sacred temples. A perfect escape for relaxation and adventure.",
        estimatedPrice: "1,800",
        duration: 10,
        budget: "Budget",
        travelStyle: "Relaxed",
        interests: "Beaches,Nature,Photography",
        groupType: "Family",
        country: "Indonesia",
        imageUrls: [
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
            "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
            "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800",
        ],
        bestTimeToVisit: ["April to October"],
        weatherInfo: ["Tropical climate", "Wet season Nov-Mar", "Dry season Apr-Oct"],
        locationCity: "Bali",
        locationCoordinates: "-8.3405,115.0920",
        locationOpenStreetMap: "https://www.openstreetmap.org/node/1",
        payment_link: "",
        itineraryJson: JSON.stringify([
            {day: 1, location: "Kuta", activities: [{time: "14:00", description: "Beach relaxation"}, {time: "19:00", description: "Sunset dinner"}]},
            {day: 2, location: "Ubud", activities: [{time: "09:00", description: "Tegallalang Rice Terrace"}, {time: "14:00", description: "Monkey Forest"}]},
        ]),
        rating: 4.6,
        reviewCount: 189,
        bookmarks: 156,
        includedServices: ["Beach Resort", "Daily Breakfast", "Airport Transfer"],
        excludedServices: ["International Flights", "Visa Fees", "Optional Tours"],
        travelTips: ["Apply sunscreen", "Stay hydrated", "Bargain at local markets"],
        creatorName: "David Lee",
        creatorAvatar: "https://i.pravatar.cc/150?u=david",
        tripCreatedAt: "2024-02-10",
        tripUpdatedAt: "2024-02-28",
        status: "published",
    },
    {
        $id: "trip-003",
        name: "Swiss Alps Adventure",
        description: "Breathtaking mountain scenery, hiking trails, and charming alpine villages await in the heart of the Swiss Alps.",
        estimatedPrice: "4,200",
        duration: 8,
        budget: "Premium",
        travelStyle: "Adventure",
        interests: "Hiking,Nature,Mountaineering",
        groupType: "Solo",
        country: "Switzerland",
        imageUrls: [
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
            "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=800",
            "https://images.unsplash.com/photo-1534126519780-5e64f19c2438?w=800",
        ],
        bestTimeToVisit: ["June to September", "December to March (skiing)"],
        weatherInfo: ["Alpine climate", "Cold temperatures", "Snow in winter"],
        locationCity: "Zermatt",
        locationCoordinates: "46.0207,7.7491",
        locationOpenStreetMap: "https://www.openstreetmap.org/node/1",
        payment_link: "",
        itineraryJson: JSON.stringify([
            {day: 1, location: "Zermatt", activities: [{time: "10:00", description: "Matterhorn Museum"}, {time: "15:00", description: "Gornergrat Railway"}]},
            {day: 2, location: "Alpine Trail", activities: [{time: "08:00", description: "5 Lakes Walk"}, {time: "14:00", description: "Sunnegga"}]},
        ]),
        rating: 4.9,
        reviewCount: 312,
        bookmarks: 203,
        includedServices: ["Mountain Hotel", "Half Board", "Swiss Travel Pass", "Mountain Guide"],
        excludedServices: ["International Flights", "Personal Gear", "Travel Insurance"],
        travelTips: ["Pack layers", "Book cable cars in advance", "Acclimatize to altitude"],
        creatorName: "Henry Martinez",
        creatorAvatar: "https://i.pravatar.cc/150?u=henry",
        tripCreatedAt: "2024-01-20",
        tripUpdatedAt: "2024-03-10",
        status: "published",
    },
];