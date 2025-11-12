import React, { createContext, useContext, useEffect, useState } from 'react';
import {readContract } from '@wagmi/core';
import { ICO } from '../Utils/Configs';
import { useAccount } from 'wagmi';
import { config } from '../main';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [ptc_balance, setPTCBalance] = useState(0); 
  const{address,isConnected} = useAccount()
  useEffect(() => {
    const getBalance = async () => {
      try {
        const res = await readContract(config, {
          address: ICO.TOKEN_CONTRACT,
          abi: ICO.TOKEN_ABI,
          functionName: 'balanceOf',
          args: [address],
        });
  
        if (res) {
          const bal = parseFloat(res.toString()) / 1e18;
          setPTCBalance(bal.toFixed(2));
        } else {
          setPTCBalance("0.00");
        }
  
        console.log(res, 'response');
      } catch (err) {
        console.error('Error fetching balance:', err);
        setPTCBalance("0.00");
      }
    };
  
    if (address && isConnected) {
      getBalance();
    }else{
        setPTCBalance("0.00");
    }
  }, [address,isConnected]);

  return (
    <AppContext.Provider value={{ ptc_balance, setPTCBalance }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
