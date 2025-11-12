import React, { useState, useEffect } from "react";
import Layout from "./Layouts/Sidebar";
import axios from "axios";
import { ICO } from "../../Utils/Configs";
import { showErrorToast, showSuccessToast } from "../../Utils/toast";
import { Trash2 } from "lucide-react";

export default function SalesList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sales, setSales] = useState([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const [formData, setFormData] = useState({
    type: "",
    name: "",
    quantity: "",
    minimum: "",
    maximum: "",
    start_at: "",
    end_at: "",
  });
  const [errors, setErrors] = useState({});
const handleDelete = async (id) => {

  try {
    await axios.get(`${ICO.SERVER_URL}/api/admin/deleteSale/${id}`);
    setIsConfirmOpen(false)
    showSuccessToast("Sale deleted successfully");
    fetchSales();
  } catch (err) {
    console.error("Error deleting sale:", err);
    showErrorToast("Failed to delete sale");
  }
};
  // Fetch sales from API
  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await axios.get(`${ICO.SERVER_URL}/api/admin/getActiveSales`);
      setSales(res.data.sales || []);
    } catch (err) {
      console.error("Error fetching sales:", err);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation
  const validateForm = () => {
    let newErrors = {};
    if (!formData.type) newErrors.type = "Type is required";
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.quantity) newErrors.quantity = "Quantity is required";
    if (!formData.minimum) newErrors.minimum = "Minimum is required";
    if (!formData.maximum) newErrors.maximum = "Maximum is required";
    if (!formData.start_at) newErrors.start_at = "Start date is required";
    if (!formData.end_at) newErrors.end_at = "End date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if(sales.length > 0){
        showErrorToast("Only one active sale is allowed at a time.");
        return;
    }
    try {
      await axios.post(`${ICO.SERVER_URL}/api/admin/saveNewSale`, formData);
      setIsModalOpen(false);
      setFormData({ type: "", name: "", quantity: "", minimum: "", maximum: "", start_at: "", end_at: "" });
      showSuccessToast("Sale created successfully");
      fetchSales(); 
    } catch (err) {
      console.error("Error creating sale:", err);
      showErrorToast("Failed to create sale");
    }
  };

  return (
    <Layout>
      {/* Card */}
      <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800 relative">
        {/* Header with Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Sales List</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium shadow-md transition"
          >
            + Create Sale
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-separate border-spacing-y-2">
            <thead>
              <tr className="text-gray-300 text-sm uppercase tracking-wide">
                <th className="px-4 py-3 text-left">S.No</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Quantity</th>
                <th className="px-4 py-3 text-left">Minimum</th>
                <th className="px-4 py-3 text-left">Maximum</th>
                <th className="px-4 py-3 text-left">Start At</th>
                <th className="px-4 py-3 text-left">End At</th>
                    <th className="px-4 py-3 text-left">Action</th>

              </tr>
            </thead>
            <tbody>
  {sales.length > 0 ? (
    sales.map((tx, index) => (
      <tr
        key={tx.id}
        className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
      >
        <td className="px-4 py-3">{index + 1}</td>
        <td className="px-4 py-3 font-medium text-white">{tx.name}</td>
        <td className="px-4 py-3">{tx.type}</td>
        <td className="px-4 py-3">{tx.price} </td>
        <td className="px-4 py-3 text-emerald-400">{tx.token_quantity}</td>
        <td className="px-4 py-3">{tx.minimum_purchase}</td>
        <td className="px-4 py-3">{tx.maximum_purchase}</td>
        <td className="px-4 py-3">{tx.start_at}</td>
        <td className="px-4 py-3">{tx.end_at}</td>
        <td className="px-4 py-3">
          <button
        onClick={() => setIsConfirmOpen(true)}
  title="Delete"
  className="flex items-center gap-1 px-2 py-1 rounded-md text-red-500 hover:text-white hover:bg-red-600 text-xs font-medium shadow-md transition"
>
  <Trash2 size={14} />
  Delete
</button>
{isConfirmOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6 relative">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Are you sure?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              This action cannot be undone. Do you really want to delete this
              sale?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsConfirmOpen(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleDelete(tx.id);
                  setIsConfirmOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

        </td>
      </tr>
    ))
  ) : (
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-lg text-[#000] font-semibold mb-4">Add Sale</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full border text-[#000] border-[#000] rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="">Select type</option>
                  <option>Pre-Sale</option>
                  <option>Public Sale</option>
                </select>
                {errors.type && <p className="text-red-500 text-xs">{errors.type}</p>}
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border text-[#000] border-[#000] rounded-lg px-3 py-2"
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              {/* Qty, Min, Max */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full border border-[#000] rounded-lg px-3 py-2"
                  />
                  {errors.quantity && <p className="text-red-500 text-xs">{errors.quantity}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Minimum</label>
                  <input
                    type="number"
                    name="minimum"
                    value={formData.minimum}
                    onChange={handleChange}
                    className="w-full border border-[#000] rounded-lg px-3 py-2"
                  />
                  {errors.minimum && <p className="text-red-500 text-xs">{errors.minimum}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Maximum</label>
                <input
                  type="number"
                  name="maximum"
                  value={formData.maximum}
                  onChange={handleChange}
                  className="w-full border border-[#000] text-[#000] rounded-lg px-3 py-2"
                />
                {errors.maximum && <p className="text-red-500 text-xs">{errors.maximum}</p>}
              </div>

              {/* Start / End */}
            <div className="grid grid-cols-2 gap-4">
  {/* Start At */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">Start At</label>
    <input
      type="datetime-local"
      name="start_at"
      value={formData.start_at}
      onChange={handleChange}
      min={new Date().toISOString().slice(0,16)} // disable past dates
      className="w-full border border-[#000] text-[#000] rounded-lg px-3 py-2"
    />
    {errors.start_at && <p className="text-red-500 text-xs">{errors.start_at}</p>}
  </div>

  {/* End At */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">End At</label>
    <input
      type="datetime-local"
      name="end_at"
      value={formData.end_at}
      onChange={handleChange}
      min={formData.start_at || new Date().toISOString().slice(0,16)} // end must be >= start
      className="w-full border border-[#000] text-[#000] rounded-lg px-3 py-2"
    />
    {errors.end_at && <p className="text-red-500 text-xs">{errors.end_at}</p>}
  </div>
</div>


              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium shadow-md transition"
              >
                Add Sale
              </button>
            </form>
          </div>
        </div>
      )}

      
    </Layout>
  );
}
