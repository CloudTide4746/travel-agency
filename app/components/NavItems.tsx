import React from "react";
import {Link, NavLink} from "react-router";
import {sidebarItems} from "~/constants";
import {cn} from "~/lib/utils";
import {useAuthStore} from "~/store/AuthStore";
import {accountLogout} from "~/lib/appwrite/services/AuthServices";

const NavItems = () => {
    const setStatus = useAuthStore((s) => s.setStatus);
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

                <div>
                    <button
                        className={cn("flex items-center justify-center p-2 rounded-2xl", {
                            "bg-red-300": true,
                        })}
                        onClick={async () => {
                            await accountLogout()
                            setStatus("loggedOut")
                        }}
                    >Logout
                    </button>
                </div>
            </div>
        </section>
    );
};

export default NavItems;
