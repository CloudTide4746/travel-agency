export const tripDetailMock = {
    id: "trip_abc123",
    name: "东京樱花之旅",
    description: "探索日本首都的传统文化与现代魅力，体验春季樱花盛开的绝美景色。穿梭在浅草、上野、涩谷与银座之间，把樱花、美食、购物与城市节奏收进一趟精致旅程。",
    estimatedPrice: "¥8,500 - ¥12,000",
    duration: 5,
    budget: "中等预算",
    travelStyle: "文化探索",
    interests: "摄影、美食、历史",
    groupType: "情侣 / 小团体",
    country: "日本 · 东京",
    imageUrls: [
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=900&q=80"
    ],
    itinerary: [
        {
            day: 1,
            location: "浅草 · 晴空塔",
            activities: [
                {time: "09:00", description: "抵达东京，酒店办理入住并短暂休整"},
                {time: "12:00", description: "浅草寺参观，漫步仲见世商店街"},
                {time: "17:30", description: "前往东京晴空塔欣赏城市夜景"}
            ]
        },
        {
            day: 2,
            location: "上野 · 秋叶原",
            activities: [
                {time: "08:30", description: "上野公园赏樱与晨间散步"},
                {time: "13:00", description: "东京国立博物馆参观"},
                {time: "18:00", description: "秋叶原自由活动，体验次元文化"}
            ]
        },
        {
            day: 3,
            location: "明治神宫 · 原宿 · 涩谷",
            activities: [
                {time: "09:00", description: "明治神宫参拜，感受静谧森林氛围"},
                {time: "12:30", description: "竹下通与表参道逛街购物"},
                {time: "18:30", description: "涩谷十字路口夜拍，登顶 Shibuya Sky"}
            ]
        }
    ],
    bestTimeToVisit: ["3月", "4月", "10月", "11月"],
    weatherInfo: [
        "春季 10-20°C，适合赏樱和城市漫步",
        "秋季 15-23°C，气候舒适，适合摄影",
        "建议携带轻薄外套与舒适步行鞋"
    ],
    location: {
        city: "Tokyo",
        coordinates: [139.6917, 35.6895],
        openStreetMap: "https://www.openstreetmap.org/relation/1543125"
    },
    payment_link: "#",
    tags: ["樱花", "城市漫游", "摄影", "美食", "购物"],
    rating: 4.8,
    reviewCount: 156,
    bookmarks: 892,
    includedServices: ["4晚精品酒店", "机场接送", "精选景点门票", "旅途顾问服务", "基础保险"],
    excludedServices: ["国际机票", "签证费用", "个人消费", "单房差"],
    travelTips: [
        "建议提前预订樱花季热门景点周边酒店。",
        "地铁出行频繁，建议准备 Suica 或 Pasmo。",
        "清晨与傍晚是最适合拍照的时间段。"
    ],
    creator: {
        name: "Travel Studio",
        avatar: "https://i.pravatar.cc/160?u=travel-studio"
    }
};
