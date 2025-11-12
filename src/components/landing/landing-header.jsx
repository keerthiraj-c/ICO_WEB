import React from 'react';
import peopleTrustLogo from "/people-trust-logo.svg";
import peopleTrustLogoDark from "/people-trust-logo-dark.svg";
import ThemeToggle from '../theme-toggle';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

const LandingHeader = () => {
  const { darkMode } = useTheme();

  const navigate = useNavigate()

  return (
    <>
      <header className="lg:pt-10 lg:px-16 lg:pb-5 p-4 border-b border-[#16499733]">
        <div className="flex items-center justify-between">
          <div className="cursor-pointer" onClick={()=>navigate('/')}>
            {darkMode ? (

              <img src={peopleTrustLogo} alt="Logo" width={200} height={50} className="max-sm:w-[150px]"/>
            ) : (
              <img
                src={peopleTrustLogoDark}
                alt="Logo"
                width={200}
                height={50}
                className="max-sm:w-[150px]"
              />
            )}
          </div>
          <div className="flex items-center gap-4">
           <ThemeToggle/>
            <button  onClick={()=>navigate('/dashboard')} className="px-4 min-h-10 border-[2px] bg-[#EFEFEF] rounded-lg text-xs md:text-base text-[#164997] font-medium cursor-pointer">
              Launch App
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default LandingHeader;
