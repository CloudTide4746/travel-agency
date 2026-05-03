import axios from "axios";
import {toast} from "sonner";


export const modelGenerate = async (prompt: string) => {
    const headers = {
        "Authorization": import.meta.env.VITE_API_KEY,
        "Content-Type": "application/json"
    }
    console.log(headers)
    const response = await axios(
        {
            method: "POST",
            url: "https://www.dmxapi.cn/v1/chat/completions",
            headers,
            data: {
                "model": "step-3.5-flash",
                "messages": [{"role": "user", "content": prompt}]
            }
        }
    );

    // 返回 AI 的回复内容
    toast.success(response.data.choices[0].message.content as string);
    return response.data.choices[0].message.content as string;

}
