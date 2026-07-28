import { appRoutes } from "@/app/router/route-config";
import { useAuthStore } from "@/modules/auth/store/auth.store";

import { AiOutlineDashboard } from "react-icons/ai";
import { PiStudentBold } from "react-icons/pi";
import { GiTeacher } from "react-icons/gi";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { TbDeviceComputerCamera } from "react-icons/tb";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { SiGoogleclassroom } from "react-icons/si";
import { IoSettingsSharp } from "react-icons/io5";
import { MdSummarize } from "react-icons/md";
import { RiFolderSettingsFill } from "react-icons/ri";
import { IoLogOut } from "react-icons/io5";
import School from "@/assets/images/smk1.png";
import { NavLink } from "react-router";

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);
  console.log("user : ", user);

  if (!user) return null;

  const menus = appRoutes
    .filter((route) => route.showInSidebar && route.roles.includes(user.role))
    .sort((a, b) => a.order - b.order);
  console.log("menus ", menus);

  return (
    <>
      <div className="flex h-screen gap-4 flex-col w-60 justify-between px-4 py-4 bg-[#081b3b] rounded-r-lg">
        {/* head */}
        <div className="flex flex-col items-center pb-2 gap-2">
          <div>
            <img src={School} alt="Logo Smk" className="h-20 w-20" />
          </div>
          <div>
            <p className="text-xl font-semibold text-white">
              Attendance School
            </p>
          </div>
        </div>
        {/* Daftar isi sidebar */}
        <div className="flex flex-1 overflow-y-auto menu-scroll flex-col gap-2 px-1">
          {/* {menus.map((route) => {
          const icon = route.icon;

          return (
            <NavLink key={route.id} to={`/${route.path}`}>
              <p>Img : {icon}</p>

              <span>{route.label}</span>
            </NavLink>
          );
        })} */}

          {menus.map((route, idx) => {
            const Icons = route.icon;
            return (
              <NavLink key={route.id} to={`/${route.path}`}>
                <div
                  key={idx}
                  className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]"
                >
                  <div>
                    <Icons className="text-white text-xl" />
                    {/* <AiOutlineDashboard className="text-white text-xl" /> */}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-white">
                      {route.label}
                    </p>
                  </div>
                </div>
              </NavLink>
            );
          })}
          {/* <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <AiOutlineDashboard className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <PiStudentBold className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Student</p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <GiTeacher className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Teacher</p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <SiGoogleclassroom className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Class</p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <RiCalendarScheduleLine className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">
                Class Schedule
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <TbDeviceComputerCamera className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Device</p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <BsFillPersonLinesFill className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">
                Real-Time Attendance
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <MdSummarize className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">
                Attendance Summary
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <RiFolderSettingsFill className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">
                Attendance Settings
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
            <div>
              <IoSettingsSharp className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">
                School Settings
              </p>
            </div>
          </div> */}
        </div>

        {/* Logout */}
        <div className="flex px-4 items-center gap-4 cursor-pointer rounded-lg p-2 hover:bg-[#29487a]">
          <div>
            <IoLogOut className="text-white text-xl" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-white">Logout</p>
          </div>
        </div>
      </div>
    </>
  );
}
