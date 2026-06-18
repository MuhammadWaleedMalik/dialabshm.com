"use client";

import { useState, useEffect } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useNotification } from "@/context/NotificationContext";
import { useAuth } from "@/context/AuthContext";
import {
  FaUsers,
  FaCheckCircle,
  FaBan,
  FaTrashAlt,
  FaToggleOn,
  FaToggleOff,
  FaEdit,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaLock,
  FaBriefcase,
  FaUser,
  FaDatabase
} from "react-icons/fa";

interface UserListProfile {
  id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  subscription: {
    package: "basic" | "standard" | "premium";
    status: "active" | "seized";
    updatedAt: string;
  } | null;
  createdAt: string;
}

export default function DashboardPage() {
  const { showNotification } = useNotification();
  const { user: currentAdmin } = useAuth();

  const [users, setUsers] = useState<UserListProfile[]>([]);
  const [contactForm, setContactForm] = useState({
    phone: "",
    email: "",
    address: "",
    facebook: "",
    linkedin: "",
    instagram: "",
    youtube: "",
  });

  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isUpdatingContact, setIsUpdatingContact] = useState(false);
  const [activeTab, setActiveTab] = useState<"users" | "settings">("users");

  // Fetch all users list (Admin only)
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      } else {
        showNotification("Failed to load registered users.", "error");
      }
    } catch (err) {
      showNotification("Error connecting to users server.", "error");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  // Fetch current website contact info
  const fetchContact = async () => {
    try {
      const res = await fetch("/api/contact");
      if (res.ok) {
        const data = await res.json();
        if (data && !data.error) {
          setContactForm(data);
        }
      }
    } catch (err) {
      console.log("Failed to load website settings in dashboard");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchContact();
  }, []);

  // Delete User Action
  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to permanently delete this user account?")) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, { method: "DELETE" });
      if (res.ok) {
        showNotification("User account deleted successfully.", "success");
        fetchUsers(); // Refresh
      } else {
        const data = await res.json();
        showNotification(data.error || "Failed to delete user.", "error");
      }
    } catch (err) {
      showNotification("Network error deleting user.", "error");
    }
  };

  // Seize / Suspend Package Action
  const handleToggleSeize = async (userId: string) => {
    try {
      const res = await fetch("/api/admin/seize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      const data = await res.json();

      if (res.ok) {
        showNotification(data.message, "success");
        fetchUsers(); // Refresh
      } else {
        showNotification(data.error || "Failed to alter subscription status.", "error");
      }
    } catch (err) {
      showNotification("Network error altering subscription.", "error");
    }
  };

  // Update Website Settings
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingContact(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      if (res.ok) {
        showNotification("Website settings updated successfully! Dynamic details are live.", "success");
      } else {
        const data = await res.json();
        showNotification(data.error || "Failed to update contact settings.", "error");
      }
    } catch (err) {
      showNotification("Network error updating contact settings.", "error");
    } finally {
      setIsUpdatingContact(false);
    }
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  // Metrics
  const totalUsers = users.length;
  const activeSubs = users.filter((u) => u.subscription?.status === "active").length;
  const seizedSubs = users.filter((u) => u.subscription?.status === "seized").length;

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#090e1a] text-slate-800 dark:text-slate-200 py-12 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header Dashboard Summary */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-900 rounded-full uppercase tracking-wider">
                  Admin System
                </span>
                <span className="text-xs text-slate-400 font-mono">v1.2.0</span>
              </div>
              <h1 className="text-3xl font-extrabold text-[#15305b] dark:text-white mt-1.5">
                DiaLabSHM Admin Portal
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Manage registered user configurations, subscriptions, and Dynamic Website parameters.
              </p>
            </div>
            {/* Admin Tag */}
            <div className="flex items-center gap-3 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-xs">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div>
                <p className="font-bold text-[#15305b] dark:text-white leading-none">{currentAdmin?.fullName}</p>
                <p className="text-[10px] text-slate-400 mt-1">{currentAdmin?.email}</p>
              </div>
            </div>
          </div>

          {/* Metrics Widget Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Metric 1 */}
            <div className="bg-white dark:bg-[#0f172a]/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-850/30 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Customer Accounts</p>
                <h4 className="text-3xl font-black mt-2 text-[#15305b] dark:text-white">{totalUsers}</h4>
              </div>
              <div className="w-12 h-12 bg-sky-500/10 text-sky-500 rounded-xl flex items-center justify-center text-xl">
                <FaUsers />
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-white dark:bg-[#0f172a]/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-850/30 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active CVD Subscriptions</p>
                <h4 className="text-3xl font-black mt-2 text-green-500">{activeSubs}</h4>
              </div>
              <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center text-xl">
                <FaCheckCircle />
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-white dark:bg-[#0f172a]/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-850/30 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Seized Subscriptions</p>
                <h4 className="text-3xl font-black mt-2 text-red-500">{seizedSubs}</h4>
              </div>
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center text-xl">
                <FaBan />
              </div>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab("users")}
              className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === "users"
                  ? "border-amber-500 text-amber-500"
                  : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              <span className="flex items-center gap-2"><FaDatabase className="text-xs" /> Users Directory</span>
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === "settings"
                  ? "border-amber-500 text-amber-500"
                  : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              <span className="flex items-center gap-2"><FaEdit className="text-xs" /> Website Contact Info</span>
            </button>
          </div>

          {/* Tab 1: Users Directory */}
          {activeTab === "users" && (
            <div className="bg-white dark:bg-[#0f172a]/80 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden animate-fadeIn">
              <div className="p-5 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-[#15305b] dark:text-white">Registered Customer Database</h3>
                <p className="text-xs text-slate-400 mt-1">Review accounts, technical profile metadata, payment card records, and suspend package access.</p>
              </div>

              {isLoadingUsers ? (
                <div className="text-center py-16">
                  <div className="w-10 h-10 border-3 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-slate-400 text-xs">Accessing record indexes...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="text-center py-16 text-slate-400 dark:text-slate-500 text-sm font-medium">
                  No standard user accounts are currently registered.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#090e1a] border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                        <th className="py-4 px-6">User Profiles</th>
                        <th className="py-4 px-6">Attributes</th>
                        <th className="py-4 px-6">CVD Package Status</th>
                        <th className="py-4 px-6">Billing Info</th>
                        <th className="py-4 px-6 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs sm:text-sm">
                      {users.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#0d1527] transition-all">
                          {/* User Column */}
                          <td className="py-4 px-6">
                            <div className="space-y-1">
                              <p className="font-bold text-[#15305b] dark:text-white text-sm">{item.fullName}</p>
                              <p className="text-xs text-slate-400 dark:text-slate-400 font-mono">@{item.name}</p>
                              <p className="text-xs text-slate-400 dark:text-slate-500">{item.email}</p>
                            </div>
                          </td>

                          {/* Attributes Column */}
                          <td className="py-4 px-6">
                            <div className="space-y-1.5 text-xs">
                              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                                <FaUser className="text-[10px] text-amber-500/80" /> Age: <strong className="text-slate-800 dark:text-white">{item.age} yrs</strong>
                              </span>
                              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                                <FaBriefcase className="text-[10px] text-amber-500/80" /> Exp: <strong className="text-slate-800 dark:text-white">{item.experience}</strong>
                              </span>
                              <p className="text-[10px] text-slate-400 italic font-sans max-w-[200px] truncate" title={item.description}>
                                "{item.description}"
                              </p>
                            </div>
                          </td>

                          {/* Package status */}
                          <td className="py-4 px-6">
                            {item.subscription ? (
                              <div className="space-y-1.5">
                                <span className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
                                  {item.subscription.package} Plan
                                </span>
                                <div>
                                  {item.subscription.status === "active" ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                                      <FaCheckCircle className="text-[9px]" /> Active
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">
                                      <FaBan className="text-[9px]" /> Seized (Suspended)
                                    </span>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-400 dark:text-slate-500 italic text-xs">No active plan</span>
                            )}
                          </td>

                          {/* Card Details */}
                          <td className="py-4 px-6">
                            {item.subscription?.cardDetails ? (
                              <div className="space-y-1 text-xs font-mono">
                                <p className="text-slate-800 dark:text-slate-200">
                                  •••• •••• •••• {item.subscription.cardDetails.cardNumber.slice(-4)}
                                </p>
                                <p className="text-[10px] text-slate-400">Exp: {item.subscription.cardDetails.expiry}</p>
                                <p className="text-[10px] text-slate-400 uppercase truncate max-w-[120px]" title={item.subscription.cardDetails.nameOnCard}>
                                  {item.subscription.cardDetails.nameOnCard}
                                </p>
                              </div>
                            ) : (
                              <span className="text-slate-400 dark:text-slate-500 italic text-xs">-</span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              {/* Seize Package Action */}
                              {item.subscription ? (
                                <button
                                  onClick={() => handleToggleSeize(item.id)}
                                  title={item.subscription.status === "active" ? "Seize subscription temporarily" : "Restore subscription"}
                                  className={`p-2 rounded-lg border text-sm transition-all cursor-pointer ${
                                    item.subscription.status === "active"
                                      ? "bg-red-500/10 hover:bg-red-500 hover:text-white border-red-500/20"
                                      : "bg-green-500/10 hover:bg-green-500 hover:text-white border-green-500/20"
                                  }`}
                                >
                                  {item.subscription.status === "active" ? (
                                    <span className="flex items-center gap-1.5 text-[10px] font-bold"><FaToggleOff /> Seize</span>
                                  ) : (
                                    <span className="flex items-center gap-1.5 text-[10px] font-bold"><FaToggleOn /> Restore</span>
                                  )}
                                </button>
                              ) : (
                                <button
                                  disabled
                                  className="p-2 rounded-lg border border-slate-100 dark:border-slate-800 text-slate-300 dark:text-slate-700 text-sm select-none cursor-not-allowed"
                                >
                                  <span className="flex items-center gap-1.5 text-[10px] font-bold"><FaToggleOff /> Seize</span>
                                </button>
                              )}

                              {/* Delete account */}
                              <button
                                onClick={() => handleDeleteUser(item.id)}
                                title="Delete user account"
                                className="p-2 rounded-lg border bg-slate-50 dark:bg-slate-800 hover:bg-red-600 hover:text-white hover:border-red-600 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm transition-all cursor-pointer"
                              >
                                <FaTrashAlt className="text-xs" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Website Contact Settings */}
          {activeTab === "settings" && (
            <div className="bg-white dark:bg-[#0f172a]/80 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden animate-fadeIn">
              <div className="p-5 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-[#15305b] dark:text-white">Dynamic Content Configuration</h3>
                <p className="text-xs text-slate-400 mt-1">Configure global contact variables instantly loaded in the Navbar, Topbar, Footer, and Contact pages.</p>
              </div>

              <form onSubmit={handleContactSubmit} className="p-6 md:p-8 space-y-6">
                
                {/* Physical Contact fields */}
                <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest border-b border-slate-150 dark:border-slate-800 pb-2 mb-4">
                  Corporate Coordinates
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Business Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaPhoneAlt />
                      </div>
                      <input
                        name="phone"
                        type="text"
                        required
                        value={contactForm.phone}
                        onChange={handleContactChange}
                        placeholder="+86 13515887660"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Corporate Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaEnvelope />
                      </div>
                      <input
                        name="email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={handleContactChange}
                        placeholder="trade@dialabshm.com"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Physical Headquarters Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                      <FaMapMarkerAlt />
                    </div>
                    <input
                      name="address"
                      type="text"
                      required
                      value={contactForm.address}
                      onChange={handleContactChange}
                      placeholder="No.998, Zhongguan Road, Zhenhai District, Ningbo, China"
                      className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                    />
                  </div>
                </div>

                {/* Social Networks fields */}
                <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest border-b border-slate-150 dark:border-slate-800 pb-2 mb-4 pt-4">
                  Social Channels
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Facebook */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Facebook URL
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaFacebookF />
                      </div>
                      <input
                        name="facebook"
                        type="url"
                        value={contactForm.facebook}
                        onChange={handleContactChange}
                        placeholder="https://facebook.com/ningbo"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      LinkedIn URL
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaLinkedinIn />
                      </div>
                      <input
                        name="linkedin"
                        type="url"
                        value={contactForm.linkedin}
                        onChange={handleContactChange}
                        placeholder="https://linkedin.com/company"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Instagram */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Instagram URL
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaInstagram />
                      </div>
                      <input
                        name="instagram"
                        type="url"
                        value={contactForm.instagram}
                        onChange={handleContactChange}
                        placeholder="https://instagram.com/crysdiam"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* YouTube */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      YouTube URL
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                        <FaYoutube />
                      </div>
                      <input
                        name="youtube"
                        type="url"
                        value={contactForm.youtube}
                        onChange={handleContactChange}
                        placeholder="https://youtube.com/@Ningbo"
                        className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    type="submit"
                    disabled={isUpdatingContact}
                    className="bg-[#15305b] hover:bg-[#0e2243] text-white py-2.5 px-6 rounded-xl text-sm font-semibold transition-all shadow flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isUpdatingContact ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Update Coordinates</>
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>
      </div>
    </ProtectedRoute>
  );
}
