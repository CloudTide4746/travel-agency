// @ts-ignore
import type {Trip} from "@/app";
import {modelGenerate} from "~/lib/ai/modelGenerate";
import {toast} from "sonner";
import type {ScheduleFormProps} from "~/routes/AIForm/ScheduleForm";
import {TripServices} from "~/lib/appwrite/services/TripServices";


/**
 * AI 生成 Trip 的请求结构
 * 所有字段留空，由 AI 自由发挥或用户自定义
 */
export interface GenerateTripRequest {
    country?: string;
    duration?: number;
    budget?: string;
    travelStyle?: string;
    interests?: string;
    groupType?: string;
    customPrompt?: string;
}

/**
 * AI 返回的 Trip 原始数据（结构与 Trip 一致）
 */
export type GenerateTripRaw = Omit<Trip, "$id" | "$createdAt" | "$updatedAt">;

/**
 * TripGenerator - AI 生成 Trip 的服务
 */
export const TripGenerator = {
    /**
     * 调用 AI 生成符合数据库 schema 的 Trip 数据
     * @param request - 可选的筛选条件，不传则由 AI 自由发挥
     * @returns 生成的 Trip 数据（未写入数据库）
     */
    async generate(request: GenerateTripRequest): Promise<GenerateTripRaw> {
        const prompt = "用户输入的数据是：" + JSON.stringify(request) + "\n" + TRIP_GENERATION_PROMPT
        const trip = await modelGenerate(prompt)

        // 提取 JSON（去除 ```json 包装）
        let jsonStr = trip;
        const match = trip.match(/```json\s*([\s\S]*?)\s*```/);
        if (match && match[1]) {
            jsonStr = match[1];
        }

        const result: GenerateTripRaw = JSON.parse(jsonStr)
        toast.success("行程生成成功")
        return result;
    },

    /**
     * 生成并直接保存到数据库
     */
    async generateAndSave(request: GenerateTripRequest): Promise<Trip> {
        const trip = await this.generate(request)
        console.log(trip)
        const response = await TripServices.createTrip(trip)
        toast.success("行程创建成功,行程已添加进数据库")
        return response as unknown as Trip;

    },
};

/**
 * AI 生成 Trip 的 Prompt
 * 包含完整的 Trip schema 说明和输出格式要求
 */
export const TRIP_GENERATION_PROMPT = `
你是一位专业旅行规划师。请根据用户提供的条件，生成一个完整的 Trip 行程数据对象。

## 【Trip Schema 字段说明】

### 必填字段
- name: string, 行程名称，30字以内，如 "7 Days Golden Japan Adventure"
- description: string, 详细描述，150-300字，包含行程亮点、特色体验、适合人群
- estimatedPrice: string, 价格，格式如 "$2,500" 或 "$1,200 - $1,800"
- duration: number, 天数，如 7（必须是大于 0 的整数）
- budget: string, 预算等级：Luxury / Mid-range / Budget
- travelStyle: string, 旅行风格：Adventure / Cultural / Relaxation / Luxury / Family / Honeymoon / Backpacking
- interests: string, 兴趣标签，逗号分隔，如 "food,photography,nature,history"
- groupType: string, 团队类型：Solo / Couple / Family / Group / Business
- country: string, 国家名称，如 "Japan"
- imageUrls: string[], 图片 URL 数组，至少 3 张高质量图片（使用 Unsplash 或 Pexels 真实链接）
- locationCity: string, 具体城市，如 "Tokyo"
- locationCoordinates: string, 坐标，如 "35.6762° N, 139.6503° E"
- includedServices: string[], 包含的服务，至少 2 项，如 ["Airport pickup", "Hotel", "Breakfast"]
- excludedServices: string[], 不包含的服务，至少 2 项，如 ["Lunch", "Travel insurance"]

### 可选字段（尽量填充）
- bestTimeToVisit: string[], 最佳旅行时间，如 ["March-April", "October-November"]
- weatherInfo: string[], 天气信息，如 ["Spring: 15-20°C", "Autumn: 18-25°C"]
- locationOpenStreetMap: string, OpenStreetMap 链接
- payment_link: string, 支付链接
- itineraryJson: string, 行程 JSON，详细到每天的活动安排
- rating: number, 评分，0-5，如 4.8
- reviewCount: number, 评论数，如 128
- bookmarks: number, 收藏数，如 456
- travelTips: string[], 旅行提示，5-8 条实用建议
- creatorName: string, 创建者名称
- creatorAvatar: string, 创建者头像 URL
- status: string, 状态，如 "active"

## 【输出格式要求】
请严格返回 JSON 格式，示例：
{
  "name": "行程名称",
  "description": "详细描述...",
  "estimatedPrice": "$2,500",
  "duration": 7,
  "budget": "Mid-range",
  "travelStyle": "Cultural",
  "interests": "food,history,photography",
  "groupType": "Couple",
  "country": "Japan",
  "imageUrls": ["https://images.unsplash.com/...", "https://images.unsplash.com/...", "https://images.unsplash.com/..."],
  "locationCity": "Tokyo",
  "locationCoordinates": "35.6762° N, 139.6503° E",
  "includedServices": ["Airport pickup", "Hotel", "Breakfast", "Guide"],
  "excludedServices": ["Lunch", "Travel insurance"],
  "bestTimeToVisit": ["March-April", "October-November"],
  "weatherInfo": ["Spring: 15-20°C", "Autumn: 18-25°C"],
  "itineraryJson": "Day 1: Arrival in Tokyo...",
  "rating": 4.8,
  "reviewCount": 128,
  "bookmarks": 456,
  "travelTips": ["Bring comfortable walking shoes", "Learn basic Japanese phrases"],
  "creatorName": "Travel Expert Team",
  "status": "active"
}

## 【用户输入条件】
{custom_requirements}

## 【生成原则】
1. 所有必填字段必须完整填充，不能留空
2. 行程要有特色和亮点，避免千篇一律
3. 价格要符合预算档位
4. 图片链接必须真实可访问（推荐使用 Unsplash）
5. itineraryJson 要详细，包含每天的具体活动安排
6. 旅行提示要实用、有针对性

请根据以上要求，生成一个完整的 Trip JSON 对象。只返回 JSON，不要其他内容。
`;
