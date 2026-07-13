import { appRoutes } from "@/app/router/route-config";
import { useAuthStore } from "@/modules/auth/store/auth.store";
import { LayoutDashboard, LayoutDashboardIcon } from "lucide-react";
import { PiStudentBold } from "react-icons/pi";
import { GiTeacher } from "react-icons/gi";
import { SiGoogleclassroom } from "react-icons/si";
import { AiFillSchedule } from "react-icons/ai";
import { MdDashboard } from "react-icons/md";
import { FaSchool } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { NavLink } from "react-router";
import StudentIcon from "@/assets/images/student.svg";

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  const menus = appRoutes
    .filter((route) => route.showInSidebar && route.roles.includes(user.role))
    .sort((a, b) => a.order - b.order);
  console.log("menus ", menus);

  return (
    <>
      <aside className="flex flex-col h-screen bg-sidebar w-60">
        <header className="flex flex-col justify-center items-center   py-4 px-2 gap-2">
          <div className="">
            <FaSchool className="text-white" />
          </div>
          <div className="text-white">
            <p>School Attendance</p>
          </div>
        </header>
        <nav className="flex-1 overflow-y-auto px-6 py-1 sidebar-scroll ">
          <div className="flex items-center gap-4  px-2 py-2 ">
            <MdDashboard className="text-white" />
            <p className="text-white">Dashboard</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2 ">
            <PiStudentBold className="text-white" />
            <p className="text-white">Student</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <GiTeacher className="text-white" />
            <p className="text-white">Dashboard</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <SiGoogleclassroom className="text-white" />
            <p className="text-white">Class Room</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
          <div className="flex items-center  gap-4  px-2 py-2">
            <AiFillSchedule className="text-white" />
            <p className="text-white">Jadwal</p>
          </div>
        </nav>
        <div className="flex h-20 items-end  px-8 pb-4 gap-3">
          <FiLogOut className="text-white size-5" />
          <p className="text-white">Logout</p>
        </div>

        {/*         
        {menus.map((route) => {
          const icon = route.icon;

          return (
            <NavLink key={route.id} to={`/${route.path}`}>
              <p>Img : {icon}</p>

              <span>{route.label}</span>
            </NavLink>
          );
        })} */}
      </aside>
    </>
  );
}
