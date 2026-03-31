import React, {useState} from 'react'
import {Header} from "@/components";
import ScheduleForm from "@/components/AIForm/ScheduleForm";

interface FormData {
    country: string
    duration: string
    groupType: string
    travelStyle: string
    interests: string[]
    budget: string
}

function AItrips() {
    const [formData, setFormData] = useState<FormData>({
        country: "",
        duration: "",
        groupType: "",
        travelStyle: "",
        interests: [],
        budget: ""
    })

    const [isGenerating, setIsGenerating] = useState(false)

    const countries = [
        "日本", "韩国", "泰国", "新加坡", "马来西亚",
        "法国", "意大利", "英国", "德国", "西班牙",
        "美国", "加拿大", "澳大利亚", "新西兰", "中国"
    ]

    const durations = ["3天", "5天", "7天", "10天", "14天", "21天"]
    const groupTypes = ["独自一人", "情侣", "朋友", "家人", "团队"]
    const travelStyles = ["文化探索", "休闲度假", "冒险挑战", "美食之旅", "自然风光", "城市漫游"]
    const interests = ["历史古迹", "博物馆", "当地美食", "海滩", "山脉", "夜生活", "购物", "温泉", "野生动物", "摄影"]
    const budgets = ["经济型", "舒适型", "豪华型", " premium"]

    const handleInterestToggle = (interest: string) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsGenerating(true)
        console.log(formData)
        // 模拟生成
        setTimeout(() => setIsGenerating(false), 2000)
    }

    return (
        <div className="min-h-screen bg-light-200 animate-zoom-in">
            <Header title="AI 行程规划" description="使用AI生成您的专属旅行计划"/>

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
                        interests={interests}
                        countries={countries}
                        durations={durations}
                        groupTypes={groupTypes}
                        travelStyles={travelStyles}
                        budgets={budgets}
                    />
                </div>
            </main>
        </div>
    )
}

export default AItrips
