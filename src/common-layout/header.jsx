import { ConnectButton } from "@rainbow-me/rainbowkit";
import ThemeToggle from "../components/theme-toggle";

const Header = ({
  onMenuToggle = () => { },
  onMobileMenuToggle = () => { }
}) => {
  return (
    <header className="flex items-center p-4">
      <div className="flex items-center ml-auto gap-5">
        <ThemeToggle />
        <ConnectButton />
      </div>
    </header>
  );
};

export default Header;
