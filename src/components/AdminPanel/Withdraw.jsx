import React, { useEffect, useState } from "react";
import Layout from "./Layouts/Sidebar";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import {
  readContract,
  writeContract,
  waitForTransactionReceipt,
  getBalance,
} from "@wagmi/core";
import { ethers } from "ethers";
import { config } from "../../main";
import { ICO } from "../../Utils/Configs";
import { showErrorToast, showSuccessToast } from "../../Utils/toast";
import axios from "axios";

export default function WithdrawFunds() {
  const { address, isConnected } = useAccount();
  const [showModal, setShowModal] = useState(false);
  const[balanceLoading,setbalanceLoading] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const[transactions,setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [balances, setBalances] = useState({ eth: "0", usdt: "0" });
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(false);
 
const txs = async()=>{
    await axios.get(`${ICO.SERVER_URL}/api/admin/getWithdrawHistory`).then((res)=>{
        if(res.data.status == true){
            setTransactions(res.data.data);
        }else{
            setTransactions([]);
        }
    }).catch((err)=>{
        console.error("Error fetching transactions:", err);
        setTransactions([]);
    })
   }
  const fetchBalances = async () => {
  try {
    setbalanceLoading(true);
    const balance = await getBalance(config, {
      address: ICO.ICO_CONTRACT,
    });

    // USDT balance
    const usdtBal = await readContract(config, {
      abi: ICO.TOKEN_ABI,
      address: ICO.USDT_CONTRACT,
      functionName: "balanceOf",
      args: [ICO.ICO_CONTRACT],
    });

    setBalances({
      eth: balance.formatted, // already human readable
      usdt: ethers.utils.formatUnits(usdtBal, 6), // format ERC20
    });
  } catch (err) {
    console.error("Error fetching balances:", err);
    showErrorToast("Failed to fetch balances ");
  }finally {
    setbalanceLoading(false);
  }
};


  // Check owner
  const checkOwner = async () => {
    try {
      const owner = await readContract(config, {
        abi: ICO.ICO_ABI,
        address: ICO.ICO_CONTRACT,
        functionName: "owner",
      });

      setIsOwner(owner.toLowerCase() === address?.toLowerCase());
    } catch (err) {
      console.error("Error fetching owner:", err);
      setIsOwner(false);
    }
  };

  const handleWithdraw = async (coin) => {
  if (!isOwner) {
    showErrorToast("You are not the contract owner ");
    return;
  }

  try {
    setLoading(true);
    let txHash;
    console.log("Withdrawing", coin);
    if (coin === "ETH") {
      if (parseFloat(balances.eth) <= 0) {
        showErrorToast("No ETH balance in contract");
        setLoading(false);
        return;
      }

      txHash = await writeContract(config, {
        abi: ICO.ICO_ABI,
        address: ICO.ICO_CONTRACT,
        functionName: "recoverMATIC", 
        args: [address],
      });

    } else if (coin === "USDT") {
      if (!amount || parseFloat(amount) <= 0) {
        showErrorToast("Enter a valid USDT amount");
        setLoading(false);
        return;
      }

      if (parseFloat(amount) > parseFloat(balances.usdt)) {
        showErrorToast("Insufficient USDT balance ");
        setLoading(false);
        return;
      }

      txHash = await writeContract(config, {
        abi: ICO.ICO_ABI,
        address: ICO.ICO_CONTRACT,
        functionName: "recoverToken",
        args: [ICO.USDT_CONTRACT,address, ethers.utils.parseUnits(amount, 6)], 
      });
    }else{
        showErrorToast("Select a coin to withdraw ");
    }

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
        await axios.get(`${ICO.SERVER_URL}/api/admin/logWithdraw`,{
            params: {
                coin: coin,
                amount: coin === "ETH" ? balances.eth : amount,
                to: address.toString(),
                txHash: txHash.transactionHash
            }
        }).then((res)=>{
            if(res.data.status == true){
                console.log("Withdraw logged");
                 showSuccessToast(`${coin} withdrawn successfully `);
                    setShowModal(false);
                    txs();
                    setAmount("");
                    fetchBalances();
            }else{
                console.error("Failed to log withdraw");
                showErrorToast("Transaction Failed ");

            }
        })
       
    }else{
        showErrorToast("Transaction Failed ");
    }
  } catch (err) {
    console.error("Withdraw error:", err);
    showErrorToast("Withdraw failed ");
  } finally {
    setLoading(false);
  }
};

function handleWithdrawClick(coin) {
    console.log(coin,'coin')
  if (coin === "ETH") {
    setSelectedCoin("ETH");
    handleWithdraw(coin);
  } else {
    setSelectedCoin("USDT");
    setShowModal(true);
  }
}

  useEffect(() => {
    if (isConnected) {
      fetchBalances();
      checkOwner();
       if(!isOwner){
      showErrorToast('Please Connect to Owner Wallet')
    }
    }
    txs();
   

  }, [isConnected, address]);

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Admin Wallet</h2>
          <ConnectButton />
        </div>

        {/* Wallet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow rounded-xl p-6 border">
            <h3 className="text-lg font-semibold">ETH</h3>
            <p className="text-gray-500">Balance: {balances.eth} ETH</p>
            <button
              onClick={() => handleWithdrawClick("ETH")}
              disabled={!isOwner || loading || !isConnected ||!address || balanceLoading}
              className={`mt-4 px-4 py-2 rounded ${
                isOwner || !loading || isConnected ||address || balanceLoading
                  ? "bg-cyan-500 text-white hover:bg-cyan-600"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {!loading ? 'Withdraw ETH' : 'Processing...'}
            </button>
          </div>

          <div className="bg-white shadow rounded-xl p-6 border">
            <h3 className="text-lg font-semibold">USDT</h3>
            <p className="text-gray-500">Balance: {balances.usdt} USDT</p>
            <button
              onClick={() => handleWithdrawClick("USDT")}
              disabled={!isOwner || loading || !isConnected ||!address || balanceLoading}
              className={`mt-4 px-4 py-2 rounded ${
                isOwner || !loading || isConnected ||address || balanceLoading
                  ? "bg-cyan-500 text-white hover:bg-cyan-600"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {!loading ? 'Withdraw USDT' : 'Processing...'}
            </button>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-96">
              <h3 className="text-lg font-semibold mb-4">
                Withdraw {selectedCoin}
              </h3>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring focus:ring-cyan-300"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  disabled={loading}
                >
                  Close
                </button>
                <button
                  onClick={()=>handleWithdraw('USDT')}
                  disabled={loading}
                  className={`px-4 py-2 rounded ${
                    loading
                      ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                      : "bg-cyan-500 text-white hover:bg-cyan-600"
                  }`}
                >
                  {loading ? "Processing..." : "Withdraw"}
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800">
        
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          Withdraw History
        </h2>
      
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-separate border-spacing-y-2">
            <thead>
              <tr className="text-gray-300 text-sm uppercase tracking-wide">
                <th className="px-4 py-3 text-left">S.No</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Withdraw type</th>
                <th className="px-4 py-3 text-left">Wallet</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Hash</th>
              </tr>
            </thead>
      
            <tbody>
              {transactions && transactions.length > 0 ? (
              transactions.map((tx, idx) => (
                <tr
                  key={tx.id}
                  className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
                >
                  <td className="px-4 py-3">{tx.id}</td>
                  <td className="px-4 py-3 text-gray-400">{tx.created_at}</td>
                  <td className="px-4 py-3 font-medium text-white">{tx.to_address}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs rounded-lg bg-amber-500/20 text-amber-400 font-semibold">
                      {tx.coin}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-gray-300">{tx.amount}</td>
                  <td className="px-4 py-3">
                     <a
                        href={`https://sepolia.etherscan.io/tx/${tx.tx_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 text-xs rounded bg-blue-500/20 text-blue-400 font-mono cursor-pointer hover:bg-blue-500/30 transition"
                      >
                        {tx.tx_hash.substring(0, 10)}...
                      </a>
                  </td>
                </tr>
              ))) : (
                <tr>
                  <td
                    colSpan="8"
                    className="px-4 py-6 text-center text-gray-400 italic"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </Layout>
  );

  
}


  
    