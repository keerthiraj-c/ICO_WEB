import { useEffect, useState } from "react";
import axios from "axios";
import { ICO } from "../Utils/Configs";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const TransactionHistory = () => {
    const{address,isConnected} = useAccount()
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {

    if (!address || !isConnected){
        setTransactions([])
    }
    const datas = async()=>{
        try{
        await axios
        .get(`${ICO.SERVER_URL}/api/v2/getTransactionDetails?address=${address}`)
        .then((res) => {
            if (Array.isArray(res.data?.userData)) {
                setTransactions(res.data.userData);
              } else {
                setTransactions([]);
                console.warn("Unexpected API response format:", res.data);
              }
        })
    }catch(err){
        setTransactions([])
    }

    }
    datas()

  }, [address,isConnected]);

  const filteredTx = filter == "All" ? transactions : transactions.filter(tx => tx.payment_type === filter);
  console.log(filteredTx)
  const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 5;

const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentTransactions = filteredTx.slice(indexOfFirstItem, indexOfLastItem);

const totalPages = Math.ceil(filteredTx.length / itemsPerPage);

  return (
    <div className="flex flex-col gap-8 px-4 py-6 bg-cardWhite dark:bg-cardBlue rounded-lg shadow-[25px_25px_80px_10px_rgba(0,0,0,0.08)] dark:shadow-none dark:border dark:border-darkBorder dark:bg-bgBlue">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <h2 className="text-skyblue text-2xl font-bold">Transaction History</h2>
        <select
          onChange={(e) => setFilter(e.target.value)}
          className="border border-textGrayThree dark:border-ptblue-900 text-base p-2.5 font-normal rounded-lg"
        >
          <option  value="All">All Payments</option>
          <option value="USDT">USDT</option>
          <option value="ETH">ETH</option>
        </select>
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
  ) : (  
      <div className="overflow-x-auto rounded-xl shadow-md bg-white dark:bg-darkBorder mt-6">
        <table className="w-full text-sm text-left border-collapse">
          {/* Table Head */}
          <thead className="text-sm font-semibold text-gray-700 dark:text-white bg-gray-100 dark:bg-darkBorder border-b border-gray-300 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">S.No</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Payment</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Tx Hash</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Amount</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">PTC Purchased</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">USD Value</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Date</th>
              <th className="px-6 py-3 text-base font-bold text-textGrayTwo dark:text-white">Status</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white dark:bg-darkBorder divide-y divide-gray-200 dark:divide-gray-700">
            {currentTransactions.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="text-center py-6 text-gray-500 dark:text-white font-medium"
                >
                  No transactions found.
                </td>
              </tr>
            ) : (
              currentTransactions.map((tx, index) => (
                <tr
                  key={tx.trans_hash}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 uppercase font-bold text-blue-600 dark:text-blue-400">
                    {tx.payment_type}
                  </td>
                  <td className="px-6 py-4 truncate">
                    <a
                      href={`https://sepolia.etherscan.io/tx/${tx.trans_hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline font-mono font-bold text-blue-500 dark:text-blue-300"
                    >
                      {tx.trans_hash.slice(0, 6)}...{tx.trans_hash.slice(-4)}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-white font-medium">
                    {tx.crypto_value}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-white font-medium">
                    {tx.ptc_tokens}
                  </td>
                  <td className="px-6 py-4 text-gray-800 dark:text-white font-medium">
                    ${parseFloat(tx.usd_value_of_crypto).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                    {new Date(tx.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        tx.status === "success"
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                          : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-6 px-4 pb-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 font-bold text-sm border rounded-lg disabled:opacity-50 dark:text-white"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 font-bold text-sm border rounded-lg dark:text-white ${
                  currentPage === i + 1 ? "bg-skyblue text-white" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 font-bold text-sm border rounded-lg disabled:opacity-50 dark:text-white"
            >
              Next
            </button>
          </div>
        )}
      </div>
  )}



    </div>
  );
};

export default TransactionHistory;
