import {account} from "~/lib/appwrite/client";
import type {User} from '~/lib/appwrite/client';


export async function submitUser(
    {userId, email, password, name}: User
) {
    try {
        // 等待创建结果
        const session = await account.create(userId, email, password, name);
        console.log("创建成功:", session);
        return session; // 记得返回结果，方便 UI 层处理后续逻辑（如自动登录）
    } catch (error: any) {
        console.error("创建失败:", error.message);
        throw error; // 将错误抛出，以便在调用处显示弹窗提醒
    }
}

export function createUser(user: User) {
    submitUser(user).then((res: any) => {
        console.log(res)
    }).catch((err: any) => {
        console.log(err)
    })
}



