import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { ICO } from "../Utils/Configs";
import { useAccount } from "wagmi";
import { showErrorToast, showLoadingToast, showSuccessToast } from "../Utils/toast";
import {readContract, waitForTransactionReceipt, writeContract } from '@wagmi/core';
import { config } from "../main";
import { decodeEventLog } from 'viem';
import { ConnectButton } from "@rainbow-me/rainbowkit";

const StakingTransaction = () => {
  const [activeTab, setActiveTab] = useState("Active");
  const { address, isConnected } = useAccount();
  const tabs = ["Active", "Completed"];
  const [stakeHistory, setStakeHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitted, setsubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const getRecords = async () => {
    setLoading(true); // Start loading
    try {
      const res = await axios.get(`${ICO.SERVER_URL}/api/v2/getStakeHistory?address=${address}`);
      console.log(res.data);
      if (res.data.status === true) {
        setStakeHistory(res.data.data);
      } else {
        setStakeHistory([]);
      }
    } catch (err) {
      console.log(err);
      setStakeHistory([]);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 2000);

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (address && isConnected) {
      getRecords();
    }else{
      setStakeHistory([]);
    }
  }, [address, isConnected]);
  const filteredStakes = useMemo(() => {
    if (!stakeHistory.length) return [];

    return stakeHistory.filter(stake => {
      if (activeTab === "Active") {
        return stake.withdraw_status !== 'SUCCESS';
      } else {
        return stake.withdraw_status === 'SUCCESS';
      }
    });
  }, [stakeHistory, activeTab]);
  const checkWithdrawClaim = (valid_till) => {
    const validTillDate = new Date(valid_till);
    return validTillDate < currentTime;
  };
  const stakeName = [
    {
      Name : 'Basic'
    },
    {
      Name : 'Growth'
    },
    {
      Name : 'Impact'
    },
    {
      Name : 'Legacy'
    }
  ]
  const withdrawPTC = async(plan_id,id,expectedRewards) => {
    console.log(plan_id,id,expectedRewards);
    try{
      if(!address || !isConnected){
        showErrorToast('Please Connect your wallet');
        return
      }
      setsubmitted(true)
      showLoadingToast('Please wait While Transaction is in Progress!!!')
      let hash = await writeContract(config, {
        abi: ICO.STAKING_ABI,
        address: ICO.STAKING_CONTRACT,
        functionName: "withdraw",
        args: [
           plan_id
        ],
        gasLimit: "200000",
    });
    hash = await waitForTransactionReceipt(config, {
        hash: hash,
        confirmations: 1,
    });
    console.log(hash,'hash for withdraw')
    let rewardAmounts;
    if(hash.status == 'success'){

      const successParams = {
        address,
        rewardAmount:expectedRewards,
        plan_id: plan_id,
        transHash: hash.transactionHash,
        id:id
    };
    console.log(successParams,'success Parms')
    const saveData = await axios.post(`${ICO.SERVER_URL}/api/v2/updateStake`, successParams);
    console.log(saveData,'savedata')
    if (saveData.data.status == true) {
        showSuccessToast(`PTC Tokens Claimed Successfully!!!!`);
        setTimeout(() => {
          window.location.reload()
        }, 500);
    } else {
        showErrorToast('Something went wrong..Please try Again later');
        return;
    }
    }else{
      showErrorToast('Something went wrong..Please try Again later');
      return;
    }

    }catch(err){
      console.log(err);
      showErrorToast('Something went wrong while Unstake')
    }finally{
      setsubmitted(false)
    }
  }
  return (
    <div className="flex flex-col gap-8 px-4 py-6 bg-cardWhite dark:bg-cardBlue rounded-lg shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:shadow-none dark:border dark:border-darkBorder dark:bg-bgBlue">
      <div className="flex justify-between">
        <h2 className="justify-start text-skyblue text-2xl font-bold">
          Staking Transaction
        </h2>
        <ul className="flex justify-center gap-4 bg-emptyRange dark:bg-darkBlueFour rounded-xl p-1">
          {tabs.map((tab) => (
            <li
              key={tab}
              className={`cursor-pointer px-4 py-2 font-medium text-base transition-all w-full rounded-[10px] text-center ${
                activeTab === tab
                  ? "bg-skyblue text-white dark:text-white"
                  : "text-textGrayTwo dark:text-white hover:text-blue-500"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>
{!isConnected || !address ? (
    <div className="flex flex-col justify-center items-center py-16">
      <ConnectButton label="Connect Wallet" />
      {/* <h3 className="text-textGrayTwo dark:text-white text-center text-2xl font-semibold py-2">
        Connect your wallet
      </h3>
      <p className="text-textGrayTwo dark:text-white text-center text-base font-normal">
        Connect your wallet to view your balance and transactions.
      </p> */}
    </div>
  ) : (      <div className="overflow-x-auto rounded-xl shadow-md bg-white dark:bg-darkBorder mt-6">
        <table className="w-full text-sm text-left border-collapse">
          {/* Table Head */}
          <thead className="text-sm font-semibold text-gray-700 dark:text-white bg-gray-100 dark:bg-darkBorder border-b border-gray-300 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">S No</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Plan</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Transaction Hash</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Staked Token</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Rewards</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Ends on</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Status</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white dark:bg-darkBorder divide-y divide-gray-200 dark:divide-gray-700">
            {filteredStakes.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-500 dark:text-white font-medium">
                  No Staking records found.
                </td>
              </tr>
            ) : (
              filteredStakes.map((stake, index) => (
                <tr key={stake.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">{index + 1}</td>
                  <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">
                    {stakeName[Number(stake.plan_id) - 1].Name}
                  </td>
                  <td className="px-6 py-4 truncate">
                    {stake.stake_status === "SUCCESS" && stake.withdraw_status !== "SUCCESS" && (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${stake.stake_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline font-mono font-bold text-blue-500 dark:text-blue-300"
                      >
                        {stake.stake_hash.slice(0, 6)}...{stake.stake_hash.slice(-4)}
                      </a>
                    )}
                    {stake.stake_status === "SUCCESS" && stake.withdraw_status === "SUCCESS" && (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${stake.withdraw_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline font-mono font-bold text-blue-500 dark:text-blue-300"
                      >
                        {stake.withdraw_hash.slice(0, 6)}...{stake.withdraw_hash.slice(-4)}
                      </a>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-white font-medium">{stake.amount} PTC</td>
                  <td className="px-6 py-4 text-gray-700 dark:text-white font-medium">
                    {(parseFloat(stake.amount) * parseFloat(stake.rewardfee / 100)).toFixed(2)} PTC
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-white font-medium">
                    {new Date(stake.valid_till).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        stake.withdraw_status === "PENDING"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      }`}
                    >
                      {stake.withdraw_status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {checkWithdrawClaim(stake.valid_till) && stake.withdraw_status !== "SUCCESS" ? (
                      <button
                        disabled={submitted || !address || !isConnected}
                        onClick={() =>
                          withdrawPTC(
                            stake.plan_id,
                            stake.id,
                            parseFloat(stake.amount) * parseFloat(stake.rewardfee / 100)
                          )
                        }
                        className={`text-sm text-white bg-skyblue px-4 py-2 rounded-lg flex items-center ${
                          submitted || !isConnected
                            ? "bg-skyblue !cursor-not-allowed opacity-60"
                            : "bg-skyblue hover:bg-skyblue/90 cursor-pointer"
                        }`}
                      >
                        {submitted ? "Processing..." : "Withdraw PTC"}
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-blue-400 text-gray-200 px-4 py-2 rounded-lg cursor-not-allowed"
                      >
                        {stake.withdraw_status === "SUCCESS" ? "Rewards Claimed" : "Ongoing Stake"}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
  )}
    </div>
  );
};

export default StakingTransaction;
