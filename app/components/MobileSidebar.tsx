import React from "react";
import NavItems from "./NavItems";
import { cn } from "~/lib/utils";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileSidebar = ({ isOpen, onClose }: MobileSidebarProps) => {
  return (
    <>
      {/* 背景遮罩 (Backdrop) */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* 抽屉式侧边栏 (Drawer Sidebar) */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-70 bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="relative h-full flex flex-col">
          {/* 关闭按钮 (放在右上角) */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 hover:bg-gray-100 rounded-full transition"
          >
            <img
              src="/assets/icons/decrement.svg"
              alt="close"
              className="size-6 rotate-45"
            />
          </button>

          {/* 导航菜单内容 */}
          <div className="flex-1 overflow-y-auto">
            <NavItems />
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileSidebar;
