import React, {useEffect, useState} from "react";
import {Header} from "~/components";
import ScheduleForm from "~/routes/AIForm/ScheduleForm";
import {UnsplashUtils} from "~/lib/unsplash/unsplash_utils";
import {useUIStore} from "~/store/UIstore";
import {createZustandSelector} from "~/lib/utils";
import DetailTrip from "~/components/DetailTrip";
import {TripGenerator} from "~/lib/ai/TripGenerator";
import {toast} from "sonner";
import {modelGenerate} from "~/lib/ai/modelGenerate";
import {useMutation} from "@tanstack/react-query";
import {UserInform} from "~/store/UserInformStore";

const information_constants = {
    countries: [
        "日本",
        "韩国",
        "泰国",
        "新加坡",
        "马来西亚",
        "法国",
        "意大利",
        "英国",
        "德国",
        "西班牙",
        "美国",
        "加拿大",
        "澳大利亚",
        "新西兰",
        "中国",
    ],
    durations: ["3天", "5天", "7天", "10天", "14天", "21天"],
    groupTypes: ["独自一人", "情侣", "朋友", "家人", "团队"],
    travelStyles: [
        "文化探索",
        "休闲度假",
        "冒险挑战",
        "美食之旅",
        "自然风光",
        "城市漫游",
    ],
    interests: [
        "历史古迹",
        "博物馆",
        "当地美食",
        "海滩",
        "山脉",
        "夜生活",
        "购物",
        "温泉",
        "野生动物",
        "摄影",
    ],
    budgets: ["经济型", "舒适型", "豪华型", " premium"],
};

interface FormData {
    country: string;
    duration: string;
    groupType: string;
    travelStyle: string;
    interests: string[];
    budget: string;
}

function AItrips() {
    const UseisAIGenerated = createZustandSelector("isAIGenerated");
    const UseSetIsAIGenerated = createZustandSelector("setIsAIGenerated");
    const isAIGenerated = UseisAIGenerated();
    const setIsAIGenerated = UseSetIsAIGenerated();

    // const isAIGenerated = useUIStore(state => state.isAIGenerated)
    // const setIsAIGenerated = useUIStore(state => state.setIsAIGenerated)
    const [formData, setFormData] = useState<FormData>({
        country: "",
        duration: "",
        groupType: "",
        travelStyle: "",
        interests: [],
        budget: "",
    });

    const [isGenerating, setIsGenerating] = useState(false);

    const handleInterestToggle = (interest: string) => {
        setFormData((prev) => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter((i) => i !== interest)
                : [...prev.interests, interest],
        }));
    };
    // useEffect(() => {
    //     const fetchData = async () => {
    //         const response = await modelGenerate("你好啊")
    //         console.log(response)
    //     }
    //
    //     fetchData()
    // }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (UserInform.userRole !== "admin") {
            toast.error("只有管理员才能生成行程")
            return
        }
        setIsGenerating(true);

        try {
            // 将表单数据转换为 GenerateTripRequest 格式
            const request = {
                country: formData.country,
                duration: parseInt(formData.duration.replace(/[^0-9]/g, ""), 10),
                budget: formData.budget,
                travelStyle: formData.travelStyle,
                interests: formData.interests.join(","), // string[] -> comma-separated string
                groupType: formData.groupType,
            };

            // 调用 AI 生成行程
            const generatedTrip = await TripGenerator.generateAndSave(request);
            console.log("生成的行程:", generatedTrip);
            window.location.href = "/trips/" + generatedTrip.$id;
            setIsAIGenerated(true);
            const tripMutation = useMutation(
                ["trip"],
            )
        } catch (error) {
            console.error("生成行程失败:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    // useEffect(() => {
    //     const api = new UnsplashUtils();
    //
    //     api.getRandomPhoto()
    //         .then((res) => {
    //             console.log("图片数据:", res); // ⚠️你现在 return 的是 res
    //         })
    //         .catch((err) => {
    //             console.error(err);
    //         });
    // }, []);

    return (
        <div className="min-h-screen bg-light-200 animate-zoom-in">
            <Header title="AI 行程规划" description="使用AI生成您的专属旅行计划"/>
            {!isAIGenerated ? (
                <main className="wrapper py-8">
                    <div className="max-w-2xl mx-auto">
                        {/* 介绍卡片 */}
                        {/* 表单 */}
                        <ScheduleForm
                            handleSubmit={handleSubmit}
                            formData={formData}
                            isGenerating={isGenerating}
                            setFormData={setFormData}
                            handleInterestToggle={handleInterestToggle}
                            interests={information_constants.interests}
                            countries={information_constants.countries}
                            durations={information_constants.durations}
                            groupTypes={information_constants.groupTypes}
                            travelStyles={information_constants.travelStyles}
                            budgets={information_constants.budgets}
                        />
                    </div>
                </main>
            ) : (
                <DetailTrip/>
            )}
        </div>
    );
}

export default AItrips;
