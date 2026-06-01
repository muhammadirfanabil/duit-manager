import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  PlusCircle,
  Target,
  UserCircle,
} from "lucide-react";

const menus = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/riwayat", label: "Riwayat", icon: ArrowLeftRight },
  { to: "/tambah", label: "Tambah", icon: PlusCircle },
  { to: "/budget", label: "Budget", icon: Target },
  { to: "/akun", label: "Akun", icon: UserCircle },
];

export default function BottomNav() {
  return (
    <nav className="fixed py-3 bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center px-2">
      {menus.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-xs font-medium transition ${isActive ? "text-[#0F5845]" : "text-gray-400"}`
          }
        >
          <Icon size={22} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
