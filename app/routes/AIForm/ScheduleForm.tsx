import React from 'react'

interface ScheduleFormData {
    country: string
    duration: string
    groupType: string
    travelStyle: string
    interests: string[]
    budget: string
}

export interface ScheduleFormProps {
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
    formData: ScheduleFormData
    isGenerating: boolean
    setFormData: React.Dispatch<React.SetStateAction<ScheduleFormData>>
    handleInterestToggle: (interest: string) => void
    interests: string[]
    countries: string[]
    durations: string[]
    groupTypes: string[]
    travelStyles: string[]
    budgets: string[]
}

const ScheduleForm = ({
                          handleSubmit,
                          formData,
                          isGenerating,
                          setFormData,
                          handleInterestToggle,
                          interests,
                          countries,
                          durations,
                          groupTypes,
                          travelStyles,
                          budgets,
                      }: ScheduleFormProps) => {
    return (

        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-100 animate-fade-in-up">
                <h3 className="text-lg font-semibold text-dark-100 mb-6 flex items-center gap-2">
                    基本信息
                </h3>

                {/* 目的地/国家 */}
                <div className="space-y-2 mb-6">
                    <label className="text-sm font-medium text-gray-700">目的地国家</label>
                    <select
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all bg-white"
                    >
                        <option value="">选择目的地</option>
                        {countries.map(country => (
                            <option key={country} value={country}>{country}</option>
                        ))}
                    </select>
                </div>

                {/* 持续时长 */}
                <div className="space-y-2 mb-6">
                    <label className="text-sm font-medium text-gray-700">旅行时长</label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                        {durations.map(duration => (
                            <button
                                key={duration}
                                type="button"
                                onClick={() => setFormData({...formData, duration})}
                                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                    formData.duration === duration
                                        ? "bg-primary-100 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {duration}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 组别类型 */}
                <div className="space-y-2 mb-6">
                    <label className="text-sm font-medium text-gray-700">出行类型</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        {groupTypes.map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setFormData({...formData, groupType: type})}
                                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                    formData.groupType === type
                                        ? "bg-primary-100 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 偏好设置 */}
            <div className="bg-white rounded-2xl p-6 shadow-100 animate-fade-in-up"
                 style={{animationDelay: "100ms"}}>
                <h3 className="text-lg font-semibold text-dark-100 mb-6 flex items-center gap-2">
                    旅行偏好
                </h3>

                {/* 旅行风格 */}
                <div className="space-y-2 mb-6">
                    <label className="text-sm font-medium text-gray-700">旅行风格</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {travelStyles.map(style => (
                            <button
                                key={style}
                                type="button"
                                onClick={() => setFormData({...formData, travelStyle: style})}
                                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                    formData.travelStyle === style
                                        ? "bg-primary-100 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {style}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 兴趣爱好 */}
                <div className="space-y-2 mb-6">
                    <label className="text-sm font-medium text-gray-700">兴趣爱好（可多选）</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        {interests.map(interest => (
                            <button
                                key={interest}
                                type="button"
                                onClick={() => handleInterestToggle(interest)}
                                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                    formData.interests.includes(interest)
                                        ? "bg-primary-100 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {interest}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 预算 */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">预算范围</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {budgets.map(budget => (
                            <button
                                key={budget}
                                type="button"
                                onClick={() => setFormData({...formData, budget})}
                                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                    formData.budget === budget
                                        ? "bg-primary-100 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {budget}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 提交按钮 */}
            <button
                type="submit"
                disabled={isGenerating || !formData.country || !formData.duration || !formData.groupType}
                className="w-full py-4 bg-amber-300 hover:bg-amber-400 hover:shadow-400 hover:scale-110 duration-75 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 animate-fade-in-up"
                style={{animationDelay: "200ms"}}

            >
                {isGenerating ? (
                    <>
                        AI 正在生成行程...
                    </>
                ) : (
                    <>
                        生成 AI 行程
                    </>
                )}
            </button>
        </form>
    )
}
export default ScheduleForm
