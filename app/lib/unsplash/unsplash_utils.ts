import axios from "axios";
import {UnSplashBase} from "~/constants";

const accessKey = import.meta.env.VITE_UNSPLASH_API_KEY;
// console.log("accessKey:", accessKey);
const unsplashRequest = axios.create({
    baseURL: UnSplashBase,
    headers: {
        Authorization: `Client-ID ${accessKey}`,
        "Accept-Version": "v1",
    },
});

// ==================== Types ====================

export interface UnsplashUrls {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
    small_s3: string;
}

export interface UnsplashUser {
    id: string;
    username: string;
    name: string;
    portfolio_url: string | null;
    location: string | null;
    profile_image: {
        small: string;
        medium: string;
        large: string;
    };
}

export interface UnsplashPhoto {
    id: string;
    slug: string;
    width: number;
    height: number;
    color: string;
    blur_hash: string;
    description: string | null;
    alt_description: string | null;
    urls: UnsplashUrls;
    likes: number;
    user: UnsplashUser;
    location: {
        name: string | null;
        city: string | null;
        country: string | null;
        position: {
            latitude: number;
            longitude: number;
        };
    };
    tags: Array<{ type: string; title: string }>;
    views: number;
    downloads: number;
}

export interface ParsedPhoto {
    id: string;
    altDescription: string | null;
    regularUrl: string;
    smallUrl: string;
    thumbUrl: string;
    width: number;
    height: number;
    color: string;
    likes: number;
    photographer: {
        name: string;
        username: string;
        profileUrl: string | null;
    };
    location: {
        name: string | null;
        country: string | null;
    };
    tags: string[];
}

// ==================== Parsing Functions ====================

export function parseUnsplashPhoto(photo: UnsplashPhoto): ParsedPhoto {
    return {
        id: photo.id,
        altDescription: photo.alt_description || photo.description,
        regularUrl: photo.urls.regular,
        smallUrl: photo.urls.small,
        thumbUrl: photo.urls.thumb,
        width: photo.width,
        height: photo.height,
        color: photo.color,
        likes: photo.likes,
        photographer: {
            name: photo.user.name,
            username: photo.user.username,
            profileUrl: photo.user.portfolio_url || `https://unsplash.com/@${photo.user.username}`,
        },
        location: {
            name: photo.location.name,
            country: photo.location.country,
        },
        tags: photo.tags.map((tag) => tag.title),
    };
}

export function getPhotoAspectRatio(photo: ParsedPhoto): "landscape" | "portrait" | "square" {
    const ratio = photo.width / photo.height;
    if (ratio > 1.2) return "landscape";
    if (ratio < 0.8) return "portrait";
    return "square";
}

// ==================== UnsplashUtils Class ====================

export class UnsplashUtils {
    constructor() {
    }

    async listTopics() {
        try {
            const res = await unsplashRequest.get("/topics");
            return res.data;
        } catch (err) {
            console.error("获取 topics 失败:", err);
            throw err;
        }
    }

    async getRandomPhoto() {
        try {
            const res = await unsplashRequest.get<UnsplashPhoto>("/photos/random", {});
            return parseUnsplashPhoto(res.data);
        } catch (err) {
            console.error("获取随机图片失败:", err);
            throw err;
        }
    }

    async searchPhotos(query: string) {
        try {
            const res = await unsplashRequest.get("/search/photos", {
                params: {query},
            });
            const results = res.data.results as UnsplashPhoto[];
            return {
                total: res.data.total,
                photos: results.map(parseUnsplashPhoto),
            };
        } catch (err) {
            console.error("搜索图片失败:", err);
            throw err;
        }
    }
}




