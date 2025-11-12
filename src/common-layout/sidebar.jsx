import {
  Coins,
  DollarSign,
  LayoutDashboard,
  TrendingUp,
  Users,
  WalletMinimal,
} from "lucide-react";
import peopleTrustLogo from "/people-trust-logo.svg";
import peopleTrustLogoDark from "/people-trust-logo-dark.svg";
import { useTheme } from "../components/ThemeContext";
import { useAppContext } from "../Context/AppContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useSettings } from "../Context/SettingContext";

const Sidebar = ({
  isCollapsed = false,
  isMobileOpen = false,
  onMobileMenuToggle = () => {},
}) => {
  const { darkMode } = useTheme();
  const { ptc_balance } = useAppContext();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const{settings,loading} = useSettings()

  const navItems = [
    { key: "dashboard", icon: <LayoutDashboard className="size-[22px]" />, label: "Dashboard", path: "/dashboard" },
    { key: "ico", icon: <Coins className="size-[22px]" />, label: "ICO", path: "/ico" },
    { key: "staking", icon: <TrendingUp className="size-[22px]" />, label: "Staking", path: "/staking" },
    { key: "transaction", icon: <WalletMinimal className="size-[22px]" />, label: "Transaction", path: "/transaction" },
    { key: "referral", icon: <Users className="size-[22px]" />, label: "Referral", path: "/referral" },
  ];

  return (
    <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-[16.25rem] bg-[#F2F2F2] dark:bg-[#050F1F] shadow-lg flex-col justify-between p-4 z-50 border-r border-[#F2F2F2] dark:border-[#091E3E]">
      {/* Logo */}
      <div>
        {darkMode ? (
          <img
            src={loading || !settings || !settings?.site_logo ? peopleTrustLogo : settings.site_logo}
            alt="Logo"
            width={200}
            height={50}
            onClick={() => navigate("/")}
            className="max-w-[12.5rem] mx-auto cursor-pointer"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "/people-trust-logo.svg"; 
            }}
          />
        ) : (
          <img
            src={loading || !settings || !settings?.site_logo ? peopleTrustLogoDark : settings.site_logo}
            alt="Logo"
            width={200}
            height={50}
            onClick={() => navigate("/")}
             onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "/people-trust-logo-dark.svg"; 
            }}
            className="max-w-[12.5rem] mx-auto cursor-pointer"
          />
        )}

        {/* Navigation */}
        <nav className="mt-6">
          <ul className="space-y-2 mt-3">
          {navItems.map((item) => {
            const isActive = pathname?.toLowerCase() === item?.path;
            console.log("🚀 ~ item?.path:", item?.path)
            console.log("🚀 ~ pathname:", pathname)
            console.log("🚀 ~ isActive:", isActive)

            return (
              <li
                key={item.key}
                onClick={() => navigate(item.path)}
                className={`h-11 rounded flex items-center gap-2.5 justify-between p-2.5 cursor-pointer
                  hover:bg-lightblue hover:dark:bg-darkBorder hover:dark:text-textBlue hover:text-textBlue
                  ${
                    isActive
                      ? "bg-lightblue dark:bg-darkBorder text-textBlue"
                      : "text-black dark:text-white"
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <span>{item.icon}</span>
                  <span className="text-base font-medium">{item.label}</span>
                </div>
                {isActive && <span className="bg-textBlue w-1 h-[18px]"></span>}
              </li>
            );
          })}

          </ul>
        </nav>
      </div>

      {/* Balance Section */}
      <div className="flex flex-col gap-2 items-start">
        <div className="flex items-center gap-3 bg-white dark:bg-darkBorder p-2.5 rounded-lg w-full">
          <span className="p-2 rounded bg-lightblue dark:bg-pt-blue-600">
            <DollarSign color="#1E66D1" />
          </span>
          <span className="flex flex-col items-start justify-baseline">
            <span className="text-xs font-normal text-subText mb-2">
              Balance
            </span>
            <span className="text-base font-medium text-textGrayTwo dark:text-white">
              {ptc_balance} PTC
            </span>
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
