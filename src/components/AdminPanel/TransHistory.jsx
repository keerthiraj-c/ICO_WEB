import React, { useEffect, useState } from "react";
import Layout from "./Layouts/Sidebar";
import axios from "axios";
import { ICO } from "../../Utils/Configs";

export default function TransHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTx, setFilteredTx] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5); // dynamic dropdown
  const [filterStatus, setFilterStatus] = useState("all"); // filter by status

  useEffect(() => {
    const fetchTransactions = async () => {
      await axios
        .get(`${ICO.SERVER_URL}/api/admin/getTransactionDetails`)
        .then((res) => {
          if (res.data.status) {
            setTransactions(res.data.userData);
            setFilteredTx(res.data.userData);
          } else {
            setTransactions([]);
            setFilteredTx([]);
          }
        })
        .catch((err) => {
          console.error("Error fetching transactions:", err);
          setTransactions([]);
          setFilteredTx([]);
        });
    };
    fetchTransactions();
  }, []);

  // Handle filter
  useEffect(() => {
    if (filterStatus === "all") {
      setFilteredTx(transactions);
    } else {
      setFilteredTx(transactions.filter((tx) => tx.status === filterStatus));
    }
    setCurrentPage(1); // reset to page 1 on filter change
  }, [filterStatus, transactions]);

  // Pagination calculations
  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentRecords = filteredTx.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredTx.length / recordsPerPage);

  // Generate page numbers
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <Layout>
      <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
          <h2 className="text-xl font-semibold">ICO Transaction History</h2>

          <div className="flex items-center gap-3">
            {/* Records Per Page Dropdown */}
            <select
              value={recordsPerPage}
              onChange={(e) => {
                setRecordsPerPage(Number(e.target.value));
                setCurrentPage(1); // reset to first page
              }}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value={5}>5 / page</option>
              <option value={7}>7 / page</option>
              <option value={10}>10 / page</option>
              <option value={50}>50 / page</option>
            </select>

            {/* Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-separate border-spacing-y-2">
            <thead>
              <tr className="text-gray-300 text-sm uppercase tracking-wide">
                <th className="px-4 py-3 text-left">S.No</th>
                <th className="px-4 py-3 text-left">Timestamp</th>
                <th className="px-4 py-3 text-left">User Address</th>
                <th className="px-4 py-3 text-left">Sale Type</th>
                <th className="px-4 py-3 text-left">Payment Type</th>
                <th className="px-4 py-3 text-left">Crypto Value</th>
                <th className="px-4 py-3 text-left">PTC Tokens</th>
                <th className="px-4 py-3 text-left">Hash</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {currentRecords.length > 0 ? (
                currentRecords.map((tx, idx) => (
                  <tr
                    key={tx.id}
                    className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
                  >
                    <td className="px-4 py-3">{indexOfFirst + idx + 1}</td>
                    <td className="px-4 py-3 text-gray-400">
                      {new Date(tx.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-300">
                      {tx.address?.substring(0, 10)}...
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs rounded-lg bg-amber-500/20 text-amber-400 font-semibold">
                        {tx.sale_type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {tx.payment_type}
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-400">
                      {tx.crypto_value}
                    </td>
                    <td className="px-4 py-3 font-semibold text-blue-400">
                      {tx.ptc_tokens}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`https://sepolia.etherscan.io/tx/${tx.trans_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 text-xs rounded bg-blue-500/20 text-blue-400 font-mono cursor-pointer hover:bg-blue-500/30 transition"
                      >
                        {tx.trans_hash.substring(0, 10)}...
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 text-xs rounded-lg ${
                          tx.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : tx.status === "success"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-6 text-gray-400 italic"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Numbers */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-6 gap-2 flex-wrap">
            {pageNumbers.map((num) => (
              <button
                key={num}
                onClick={() => setCurrentPage(num)}
                className={`px-3 py-1 rounded ${
                  currentPage === num
                    ? "bg-blue-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
