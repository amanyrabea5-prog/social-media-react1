
import { NavLink } from "react-router-dom";

import {
  IoNewspaperOutline,
  IoSparklesOutline,
  IoEarthOutline,
  IoBookmarkOutline,
} from "react-icons/io5";

export default function FeedSidebar() {
  const sidebarLinks = [
    {
      title: "Feed",
      path: "/feed",
      icon: IoNewspaperOutline,
    },
    {
      title: "My Posts",
      path: "/profile",
      icon: IoSparklesOutline,
    },
    {
      title: "Community",
      path: "/profile",
      icon: IoEarthOutline,
    },
    {
      title: "Saved",
      path: "/profile",
      icon: IoBookmarkOutline,
    },
  ];

  return (
    <aside className="w-full">

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

        {sidebarLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.title}
              to={link.path}
              className={({ isActive }) =>
                `mb-2 flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={21} />

              <span>{link.title}</span>

            </NavLink>
          );
        })}

      </div>

    </aside>
  );
}
