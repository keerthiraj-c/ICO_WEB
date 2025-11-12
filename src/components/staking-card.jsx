import React, { useEffect, useState } from 'react'
import { showErrorToast, showLoadingToast, showSuccessToast } from '../Utils/toast';
import { useAccount } from 'wagmi';
import { useAppContext } from '../Context/AppContext';
import {readContract, waitForTransactionReceipt, writeContract } from '@wagmi/core';
import { config } from '../main';
import { ICO } from '../Utils/Configs';
import { ethers } from 'ethers';
import axios from 'axios';

function StakingCard({planDetail}) {
    const{address,isConnected} = useAccount()
    const[isSubmitting,setIsSubmitting] = useState(false)
    const[staked,setStaked] = useState(false)
    const[amount,setAmount] = useState(0)
    const{ptc_balance} = useAppContext()

    const checkStaked = async() => {
      try{
          await axios.get(`${ICO.SERVER_URL}/api/v2/checkStake?address=${address}&plan_id=${planDetail.plan_id}`).then((res)=>{
            console.log(res.data)
            if(res.data.status == true){
              if(res.data.staked == true){
                setStaked(true)
              }else{
                setStaked(false)
              }
            }else{
              setStaked(false)
            }
          })
      }catch(err){
        setStaked(false)
        console.log(err)
      }
    }
    useEffect(()=>{
      if(address && isConnected){
        checkStaked();
      }
    },[address,isConnected])

    
  const handleStake = async() => {
    try{
      if(amount < parseFloat(planDetail.minPurchase)){
        showErrorToast(`Min Purchase Amount is ${planDetail.minPurchase} PTC`);
        return
      }
      console.log(`PTC Balance: ${ptc_balance}, Amount: ${amount}`);
      console.log(`Parsed PTC Balance: ${parseFloat(ptc_balance)}, Parsed Amount: ${parseFloat(amount)}`);
      
      if(parseFloat(ptc_balance) < parseFloat(amount)){
        showErrorToast(`Insufficient PTC Balance to Stake`);
        return
      }
      setIsSubmitting(true)
      showLoadingToast('Please wait While Transaction is in Progress!!!')
      const tokenAmount = ethers.utils.parseEther(amount.toString())
        const allowance = await readContract(config, {
            abi: ICO.TOKEN_ABI,
            address: ICO.TOKEN_CONTRACT,
            functionName: "allowance",
            args: [address, ICO.STAKING_CONTRACT],
        });
        
        console.log("Current Allowance:", ethers.utils.formatEther(allowance), "PTC");
        
        if (allowance < parseFloat(tokenAmount)) {
            console.log("Approving tokens...");
            const approveTx = await writeContract(config, {
                abi: ICO.TOKEN_ABI,
                address: ICO.TOKEN_CONTRACT,
                functionName: "approve",
                args: [ICO.STAKING_CONTRACT, tokenAmount],
                gasLimit: "200000",
            });
            
            await waitForTransactionReceipt(config, {
                hash: approveTx,
                confirmations: 1,
            });
            
            console.log(approveTx, 'hash for USDT approval');
            console.log("Approval successful!");
        } else {
            console.log("Approval already exists, skipping...");
        }
            let hash = await writeContract(config, {
                abi: ICO.STAKING_ABI,
                address: ICO.STAKING_CONTRACT,
                functionName: "stake",
                args: [
                    tokenAmount,
                    planDetail.plan_id,                       
                ],
                gasLimit: "200000",
            });
            hash = await waitForTransactionReceipt(config, {
                hash: hash,
                confirmations: 1,
            });
            console.log(hash, 'hash for PTC purchase');
           
        if (hash.status == 'success') {
            const successParams = {
                address,
                amount: amount,
                plan_id: planDetail.plan_id,
                transHash: hash.transactionHash,
                duration:planDetail.duration,
                reward:planDetail.rewards

            };
            console.log(successParams,'success Parms')
            const saveData = await axios.post(`${ICO.SERVER_URL}/api/v2/stakePTC`, successParams);
            if (saveData.data.status == true) {
                showSuccessToast(` PTC Tokens Staked Successfully!!!!`);
                setTimeout(() => {
                  window.location.reload()
                }, 500);
            } else {
                showErrorToast('Something went wrong..Please try Again later');
                return;
            }
        }
    
      
    }catch(err){
      if (
      err?.code === 4001 || // Standard MetaMask error code for user rejection
      err?.message?.toLowerCase().includes("user denied") ||
      err?.message?.toLowerCase().includes("user rejected")
    ) {
      showErrorToast("Transaction cancelled !");
    } else {
      showErrorToast("Something went wrong!!!!");
    }
    }finally{
      setIsSubmitting(false)
    }
  }
  return (
    <div className="flex flex-col gap-8 px-4 py-6 bg-cardWhite dark:bg-cardBlue  rounded-lg shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:border-1 dark:border-darkBorder dark:bg-bgBlue">
    <div className="flex justify-between">
      <div className="flex flex-col gap-1">
        <p className="dark:text-white text-textGrayTwo text-xl font-medium">
          {planDetail.planName}
        </p>
        <span className="text-subText">{planDetail.duration} Days  lock period</span>
      </div>
      <div className="flex flex-col gap-1 text-right">
        <p className="dark:text-white text-textGrayTwo text-xl font-medium">
          {planDetail.rewardSplit}
        </p>
        <span className="text-subText text-base">Reward</span>
      </div>
    </div>
    <div className="flex justify-between items-end flex-wrap gap-2">
      <div>
      <div className="flex flex-col gap-1">
        <span className="text-subText text-xs font-medium">
          Minimum Stake
        </span>
        <p className="dark:text-white text-textGrayTwo text-xl font-medium">
          {planDetail.minPurchase} PTC
        </p>
      </div>
      <div className="flex flex-col gap-1 mt-2">
        <span className="text-subText text-xs font-medium">
          Enter Amount to Stake
        </span>
        <input
        type="text"
        placeholder={`e.g. 100`}
        value={amount}
        step="any"
        disabled={!isConnected || !address || staked}
       onChange={(e) => {
  const value = e.target.value;
  const regex = /^\d*\.?\d{0,4}$/; // digits, optional dot, up to 4 decimals

  if (!regex.test(value)) return; // block invalid input

  // ✅ Always allow empty
  if (value === "") {
    setAmount(value);
    return;
  }

  // ✅ Allow "." → convert to "0."
  if (value === ".") {
    setAmount("0.");
    return;
  }

  // ✅ Allow "0" or "0.xxx" or any number ending with "."
  if (value === "0" || value.endsWith(".") || value.startsWith("0.")) {
    setAmount(value);
    return;
  }

  // ✅ Any positive number > 0
  if (parseFloat(value) > 0) {
    setAmount(value);
  }
}}
        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-2 text-base text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-skyblue focus:border-transparent transition-all"
      />
      {/* <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300 text-sm">
        PTC
      </span> */}
      </div>
      </div>
      
      
      <div className="flex flex-col gap-1 text-right">
        <span className="text-subText text-xs font-medium">
          Rewards Distribution
        </span>
        <p className="dark:text-white text-textGrayTwo text-xl font-medium">
         After {planDetail.duration} Mins
        </p>
      </div>
      <button onClick={handleStake} disabled={!isConnected || !address || staked} className={`text-base text-white bg-skyblue p-2.5 rounded-lg h-9 flex items-center  ${isSubmitting || !isConnected ? 'bg-skyblue !cursor-not-allowed opacity-60' : 'bg-skyblue hover:bg-skyblue/90 cursor-pointer'}`}>
      {isSubmitting ? "Processing..." : isConnected && !staked ? "Stake PTC" : isConnected && staked ? "Already Staked" : "Connect Wallet"}
      </button>
    </div>
  </div>
  )
}

export default StakingCard;
