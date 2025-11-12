import axios from "axios";
import { Users, Receipt, CheckCircle, XCircle, Lock, Gift } from "lucide-react";
import React, { useEffect, useState } from "react";
import { ICO } from "../../Utils/Configs";
import { ethers } from "ethers";
import {readContract} from '@wagmi/core';
import { config } from "../../main";

export default function AdminDashboard() {
  const [statss, setStatss] = React.useState([]);
    const [transactions, settransactions] = React.useState([]);
  useEffect(() => {
  const fetchStats = async () => {
    await axios.get(`${ICO.SERVER_URL}/api/admin/dashboard`).then((res) => {
      if (res.data.status) {
        setStatss(res.data.stats);
      }
      settransactions(res.data.lastTransactions)

    });
  };
    fetchStats();
    fetchTokenData();

    const interval = setInterval(fetchTokenData, 10000);
    return () => clearInterval(interval);
}, []);
const [lockedTokens, setLockedTokens] = useState("0.00");
  const [referralTokens, setReferralTokens] = useState("0.00");
  const [stakingTokens, setStakingTokens] = useState("0.00");

  // Contract addresses
  const tokenContractAddress = ICO.TOKEN_CONTRACT;
  const referralContractAddress = ICO.REFERRAL_CONTRACT;
  const stakingContractAddress = ICO.STAKING_CONTRACT;
  const icoContractAddress = ICO.ICO_CONTRACT;
  const owner = ICO.OWNER_WALLET;

  const tokenAbi = [
    "function balanceOf(address) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
  ];
  const format = (val, decimals = 18) => {
    try {
      return parseFloat(ethers.utils.formatUnits(val || 0, decimals)).toFixed(2);
    } catch {
      return "0.00";
    }
  };
  const fetchTokenData = async () => {
    try {
      const [icoTokens, referralTokens, stakedTokens] = await Promise.all([
       await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [icoContractAddress],
        }).catch(() => 0),
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [referralContractAddress],
        }).catch(() => 0),
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [stakingContractAddress],
        }).catch(() => 0),
      ]);
      console.log("Fetched token data:", { icoTokens, referralTokens, stakedTokens });
      setLockedTokens(format(icoTokens));
      setReferralTokens(format(referralTokens));
      setStakingTokens(format(stakedTokens));
    } catch (err) {
      console.error("Error fetching contract data:", err);
      setLockedTokens("0.00");
      setReferralTokens("0.00");
      setStakingTokens("0.00");
    }
  };
  const stats = [
    { title: "Number of Users", value: statss.total_users, icon: <Users size={20} />, color: "bg-blue-500" },
    { title: "Total Transactions", value: statss.total_transactions, icon: <Receipt size={20} />, color: "bg-indigo-500" },
    { title: "Success Transaction", value: statss.successful_transactions, icon: <CheckCircle size={20} />, color: "bg-green-500" },
    { title: "Failed Transaction", value: statss.failed_transactions, icon: <XCircle size={20} />, color: "bg-red-500" },
    { title: "Locked Tokens in ICO Contract", value: lockedTokens + ' PTC', icon: <Lock size={20} />, color: "bg-purple-500" },
    { title: "Claim Contract Balance", value: referralTokens+ ' PTC', icon: <Gift size={20} />, color: "bg-pink-500" },
    { title: "Locked Tokens in Staking Contract", value: stakingTokens+ ' PTC', icon: <Lock size={20} />, color: "bg-yellow-500" },
  ];


  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-[#000]">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-xl p-5 flex items-center gap-4 hover:shadow-lg transition"
          >
            <div className={`${item.color} p-3 rounded-lg text-[#fff]`}>
              {item.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <p className="text-xl font-bold text-[#000]">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Token Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-md rounded-xl p-6">
          <p className="text-gray-500 text-sm">Sale in Live</p>
          <p className="text-2xl font-bold text-indigo-600">PTC-Presale</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6">
          <p className="text-gray-500 text-sm">Total Tokens</p>
          <p className="text-2xl font-bold text-indigo-600">101000000 PTC</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 col-span-1 lg:col-span-1">
          <p className="text-gray-500 text-sm mb-2">Tokens Remaining</p>
          <p className="text-2xl font-bold text-indigo-600 mb-2">
            {101000000 - (parseFloat(statss.purchased_tokens) || 0)} PTC
          </p>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-3 rounded-lg overflow-hidden">
            <div className="bg-indigo-500 h-3 w-[80%]"></div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800">
  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
     Recent Transactions
  </h2>

  <div className="overflow-x-auto">
    <table className="min-w-full text-sm border-separate border-spacing-y-2 overflow-x-scroll">
      <thead>
        <tr className="text-gray-300 text-sm uppercase tracking-wide">
          <th className="px-4 py-3 text-left">S.No</th>
          <th className="px-4 py-3 text-left">Timestamp</th>
          <th className="px-4 py-3 text-left">User</th>
          <th className="px-4 py-3 text-left">Sale Type</th>
          <th className="px-4 py-3 text-left">Payment Type</th>
          <th className="px-4 py-3 text-left">Tokens Purchased</th>
          <th className="px-4 py-3 text-left">USD Value</th>
          <th className="px-4 py-3 text-left">Hash</th>
        </tr>
      </thead>

      <tbody>
        {transactions.map((tx, idx) => (
          <tr
            key={tx.id}
            className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
          >
            <td className="px-4 py-3">{idx+1}</td>
            <td className="px-4 py-3 text-gray-400">{tx.created_at}</td>
            <td className="px-4 py-3 font-medium text-white">{tx.address?.substring(0,5)}...</td>
            <td className="px-4 py-3">
              <span className="px-2 py-1 text-xs rounded-lg bg-amber-500/20 text-amber-400 font-semibold">
                {tx.sale_type}
              </span>
            </td>
            <td className="px-4 py-3 font-mono text-gray-300">{tx.payment_type}</td>
            <td className="px-4 py-3 font-mono text-gray-300">{tx.ptc_tokens}</td>
            <td className="px-4 py-3 font-semibold text-emerald-400">
              {tx.usd_value_of_crypto}
            </td>
            <td className="px-4 py-3">
              <a
                href={`https://sepolia.etherscan.io/tx/${tx.trans_hash}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="px-2 py-1 text-xs rounded bg-blue-500/20 text-blue-400 font-mono cursor-pointer hover:bg-blue-500/30 transition">
                  {tx.trans_hash?.substring(0, 10)}...
                </span>
              </a>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    </div>
  );
}
