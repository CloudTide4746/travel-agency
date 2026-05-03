import Header from "~/components/Header";
import {useNavigate} from "react-router";
import {useUserInformStore} from "~/store/UserInformStore";
import {logOutUser} from "~/lib/appwrite/services/auth";

function BoardHeader({user}: {
    user: { name?: string },
}) {
    const navigate = useNavigate();
    const isLoggedIn = useUserInformStore((state) => state.isLoggedIn);
    const currentUserId = useUserInformStore((state) => state.currentUserId);

    async function handleLogout() {
        await logOutUser();
        navigate("/login");
    }

    return (
        <div className="flex justify-between items-center mb-6">
            <Header
                title={`Welcome ${user.name ? user.name : "Guest"}`}
                description="实时跟踪活动、趋势以及受欢迎的景点"
            />
            {isLoggedIn ? (
                <>
                    <p className="text-center text-gray-500">
                        您已登录 {currentUserId}
                    </p>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-amber-50 text-base text-gray-500 hover:bg-amber-100 shadow-500 font-medium rounded-lg transition-colors"
                    >
                        退出登录
                    </button>
                </>
            ) : (
                <button
                    onClick={() => navigate("/login")}
                    className="px-4 py-2 bg-amber-50 text-base text-gray-500 hover:bg-amber-100 shadow-500 font-medium rounded-lg transition-colors"
                >
                    登录
                </button>
            )}
        </div>
    );
}

export default BoardHeader;
