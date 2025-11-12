import { useEffect, useState } from "react";
import Layout from "./Layouts/Sidebar";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {readContract, waitForTransactionReceipt, writeContract } from '@wagmi/core';
import { useAccount,useBalance } from "wagmi";
import { BigNumber, ethers, utils } from 'ethers';
import { config } from "../../main"; 
import { ICO } from "../../Utils/Configs";
import { showErrorToast, showSuccessToast } from "../../Utils/toast";
import axios from "axios";

export default function PaymentSettings() {
  const { address, isConnected } = useAccount();
  const [currentRate, setCurrentRate] = useState("Loading...");
  const [newRate, setNewRate] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [checkingOwner, setCheckingOwner] = useState(false);
  const [ownerError, setOwnerError] = useState("");
  const fetchRate = async () => {
    try {
      const rate = await readContract(config, {
        abi: ICO.ICO_ABI,
        address: ICO.ICO_CONTRACT,
        functionName: "tokenAmountPerUSD",
      });
      setCurrentRate((parseFloat(rate)/10 ** 18).toString());
      const newRateFloat = parseFloat(rate)/10 ** 18;
       await axios.get(`${ICO.SERVER_URL}/api/admin/updateTokenPrice?price=${newRateFloat}`)
    } catch (err) {
      console.error("Error fetching rate:", err);
      setCurrentRate("Error");
    }
  };

  const checkOwner = async () => {
  try {
    if (!address) return;

    setCheckingOwner(true);
    setOwnerError(""); // reset previous error

    const owner = await readContract(config, {
      abi: ICO.ICO_ABI,
      address: ICO.ICO_CONTRACT,
      functionName: "owner",
    });

    if (owner.toLowerCase() === address.toLowerCase()) {
      setIsOwner(true);
      setOwnerError(""); // hide error if correct
    } else {
      setIsOwner(false);
      setOwnerError("❌ You are not the contract owner.");
    }
  } catch (err) {
    console.error("Error fetching owner:", err);
    setIsOwner(false);
    setOwnerError("⚠️ Failed to check ownership.");
  } finally {
    setCheckingOwner(false);
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isOwner) {
      showErrorToast("You are not the contract owner ");
      return;
    }
    if(newRate < 0 || isNaN(newRate) || newRate.trim() === ""){
      showErrorToast("Please enter a valid rate ");
      return;
    }

    try {
      setLoading(true);
      let txHash = await writeContract(config, {
        abi: ICO.ICO_ABI,
        address: ICO.ICO_CONTRACT,
        functionName: "setTokenPricePerUSD",
        args: [BigNumber.from(utils.parseUnits(newRate.toString(), 18))],
      });
      console.log("Tx sent:", txHash);
      txHash = await waitForTransactionReceipt(config, {
                hash: txHash,
                confirmations: 1,
      });
      if(txHash.status === 'reverted'){
        showErrorToast("Transaction Failed ");
        setLoading(false);
        return;
      }
      else if(txHash.status === 'success'){
        await axios.get(`${ICO.SERVER_URL}/api/admin/updateTokenPrice?price=${newRate}`).then((res)=>{
          if(res.data.status == true){
            showSuccessToast("Price Updated "); 
            setNewRate("");
          }else{
          showErrorToast("Failed to Update Price");

          }
        })
      }else{
        showErrorToast("Transaction Failed ");
      }
      fetchRate();
    } catch (err) {
      console.error("Error setting rate:", err);
      showErrorToast("Error updating rate ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRate();
    if (isConnected && address) {
      checkOwner();
    }
  }, [isConnected, address]);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            PAYMENT SETTINGS
          </h2>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md  px-4 py-2 text-sm font-mono text-blue-600">
            <ConnectButton />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Current Rate */}
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
              <span className="font-medium">Current Tokens per USD:</span>
              <span className="text-blue-600 font-semibold">{currentRate!= 'Loading...' && currentRate!='Error' ? currentRate + ' PTC' : 'Checking Price....'}</span>
            </div>
            <div>
              <label className="block text-gray-600 dark:text-gray-300 text-sm mb-1">
                Tokens per USD
              </label>
              <input
                type="text"
                value={newRate}
                onChange={(e) => setNewRate(e.target.value)}
                placeholder="Enter new rate"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                disabled={!isOwner || loading || !isConnected ||!address}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !isOwner || !isConnected ||!address || checkingOwner}
              className={`px-4 py-2 rounded-md transition ${
                isOwner || !loading || isConnected ||address || !checkingOwner
                  ? "bg-sky-500 hover:bg-sky-600 text-white"
                  : "bg-gray-400 text-gray-200 cursor-not-allowed"
              }`}
            >
              {loading ? "Updating..." : "Set Token Price"}
            </button>

                    {checkingOwner && (
            <p className="text-blue-500 text-sm mt-2">Checking ownership...</p>
          )}
          {ownerError && !checkingOwner && (
            <p className="text-red-500 text-sm mt-2">{ownerError}</p>
          )}
          </form>
        </div>
      </div>
    </Layout>
  );
}
