import React from "react";
import {Link, NavLink, useNavigate} from "react-router";
import {sidebarItems} from "~/constants";
import {cn} from "~/lib/utils";
import {logOutUser} from "~/lib/appwrite/services/auth";
import {useUserInformStore} from "~/store/UserInformStore";

const NavItems = () => {
    const userName = useUserInformStore((state) => state.userName);
    const userEmail = useUserInformStore((state) => state.userEmail);
    const user = {
        name: userName || "CloudTide",
        email: userEmail || "cloudtide1@gmail.com",
    };
    const navigate = useNavigate();
    const handleLogout = async () => {
        await logOutUser();
        navigate("/login");
    }
    return (
        <section className="nav-items">
            <Link to="/" className="link-logo">
                <div className=" hover:bg-blue-100 hover:shadow-lg transition flex items-center">
                    <img
                        src="/assets/icons/logo.svg"
                        alt="logo"
                        className="size-[30px]"
                    ></img>
                    <h1>Travel Agency</h1>
                </div>
            </Link>
            <div className="container">
                <nav>
                    {sidebarItems.map((item) => {
                        return (
                            <NavLink
                                key={item.id}
                                to={item.href}
                                className="hover:bg-blue-100 transition rounded-2xl"
                            >
                                {({isActive}) => (
                                    <div
                                        className={cn("flex items-center p-2 rounded-2xl", {
                                            "bg-blue-300": isActive,
                                        })}
                                    >
                                        <img
                                            src={item.icon}
                                            alt={item.label}
                                            className="size-[20px]"
                                        ></img>
                                        <span className="text-[14px] font-medium">
                      {item.label}
                    </span>
                                    </div>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>
                <footer className="nav-footer">
                    <div className="w-10 h-10 rounded-full bg-light-200 flex items-center justify-center">
                        <span className="text-sm font-semibold text-gray-600">{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <article className="w-full">
                        <div className="flex items-center justify-between w-full">
                            {/* 文字区域：使用 flex-1 确保它占据左侧所有空间 */}
                            <div className="flex-1 min-w-0">
                                <h2 className="text-sm font-semibold truncate">
                                    {user?.name || "CloudTide"}
                                </h2>
                                <p className="text-xs text-gray-500 truncate">
                                    {user?.email || "cloudtide1@gmail.com"}
                                </p>
                            </div>

                            {/* 按钮区域：固定大小，不被压缩 */}
                            <button
                                className=" cursor-pointer size-[32px] rounded-md hover:bg-blue-100 hover:shadow transition flex items-center justify-center"
                                onClick={handleLogout}
                            >
                                <img
                                    src="/assets/icons/logout.svg"
                                    className="size-[24px]"
                                    alt="logout"
                                />
                            </button>
                        </div>
                    </article>
                </footer>
            </div>
        </section>
    );
};

export default NavItems;
