import React from 'react'
import Layout from './Layouts/Sidebar'

export default function BasecoinsList() {
  const transactions = [
    {
      id: 1,
      timestamp: "2025-09-17 10:00:00",
      user: "admin",
      type: "BASE-COIN",
      symbol: "ETH",
      status: "Enabled",
      Name: "Ethereum (ETH)",
      img:"https://img.icons8.com/3d-fluency/512/ethereum.png"
    },
    {
      id: 2,
      timestamp: "2025-09-17 10:00:00",
      user: "admin",
      type: "BASE-TOKEN",
      symbol: "USDT",
      status: "Enabled",
      Name: "Tether (USDT)",
      img:"https://cdn3d.iconscout.com/3d/premium/thumb/tether-usdt-coin-3d-icon-png-download-6044470.png"
    },
  ];

  return (
    <div>
      <Layout>
        <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            Base Coins
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-gray-300 text-sm uppercase tracking-wide">
                  <th className="px-4 py-3 text-left">S.No</th>
                  <th className="px-4 py-3 text-left">Timestamp</th>
                  <th className="px-4 py-3 text-left">User</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Symbol</th>
                  <th className="px-4 py-3 text-left">Status</th>
                                    <th className="px-4 py-3 text-left">Logo</th>

                </tr>
              </thead>

              <tbody>
                {transactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
                  >
                    <td className="px-4 py-3">{tx.id}</td>
                    <td className="px-4 py-3 text-gray-400">{tx.timestamp}</td>
                    <td className="px-4 py-3 font-medium text-white">{tx.user}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs rounded-lg bg-amber-500/20 text-amber-400 font-semibold">
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-300">{tx.Name}</td>
                    <td className="px-4 py-3 font-mono text-gray-300">{tx.symbol}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-400">
                      {tx.status}
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-400">
                      <img src={tx.img} width={50} height={50}/>
                    </td>
                   
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Layout>
    </div>
  );
}
