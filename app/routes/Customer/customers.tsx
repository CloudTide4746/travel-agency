import React, {useState, useEffect} from "react";
import Header from "~/components/Header";
import CustomerModal from "~/routes/Customer/CustomerModal";
import type {Customer} from "~/index";
import {useCustomers, useCreateCustomer, useUpdateCustomer, useDeleteCustomer} from "~/hooks/useCustomers";
import {Skeleton, TableSkeleton} from "~/components/Skeleton";
import {throttle} from "lodash-es";

const ALL_COUNTRY = "All Countries";
const ALL_STATUS = "All Status";
const ALL_CATEGORY = "All Categories";

const CATEGORIES = [
    ALL_CATEGORY,
    "High Value (>=$5000)",
    "Medium Value ($1000-$4999)",
    "Low Value (<$1000)",
    "Frequent (5+ Bookings)",
    "New (<3 Bookings)",
];

export default function Customers() {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Customer | undefined>();
    const [filterCountry, setFilterCountry] = useState(ALL_COUNTRY);
    const [filterStatus, setFilterStatus] = useState(ALL_STATUS);
    const [filterCategory, setFilterCategory] = useState(ALL_CATEGORY);

    const PAGE_SIZE = 20;

    const filters = {
        search: search || undefined,
        country: filterCountry !== ALL_COUNTRY ? filterCountry : undefined,
        status: filterStatus !== ALL_STATUS
            ? (filterStatus === "Active" ? "active" : "inactive")
            : undefined,
    };

    const {data, isLoading, isFetching} = useCustomers(page, PAGE_SIZE, filters);

    // isPaginating bridges the gap between when isFetching becomes false
    // and when React has rendered the new data into the DOM.
    const [isPaginating, setIsPaginating] = useState(false);

    useEffect(() => {
        setIsPaginating(true);
        const timer = setTimeout(() => setIsPaginating(false), 800);
        return () => clearTimeout(timer);
    }, [page]);

    const showSkeleton = isLoading || isFetching || isPaginating;

    // reset to page 1 whenever filters change
    useEffect(() => {
        setPage(1);
    }, [search, filterCountry, filterStatus, filterCategory]);
    const createMut = useCreateCustomer();
    const updateMut = useUpdateCustomer();
    const deleteMut = useDeleteCustomer();

    const customers = data?.customers || [];

    // category filter runs client-side (computed from totalSpent / totalBookings — not storable in Appwrite)
    const filtered = customers.filter(c => {
        if (filterCategory === ALL_CATEGORY) return true;
        if (filterCategory === "Frequent (5+ Bookings)") return c.totalBookings >= 5;
        if (filterCategory === "New (<3 Bookings)") return c.totalBookings < 3;
        if (filterCategory === "High Value (>=$5000)") return c.totalSpent >= 5000;
        if (filterCategory === "Medium Value ($1000-$4999)") return c.totalSpent >= 1000 && c.totalSpent < 5000;
        if (filterCategory === "Low Value (<$1000)") return c.totalSpent < 1000;
        return true;
    });

    const handleSave = (formData: Omit<Customer, "$id" | "$createdAt" | "$updatedAt">) => {
        if (editing) {
            updateMut.mutate({id: editing.$id, data: formData});
        } else {
            createMut.mutate(formData);
        }
    };

    const handleDelete = (id: string) => {
        if (!confirm("Delete this customer?")) return;
        deleteMut.mutate(id);
    };

    return (
        <div className="min-h-screen bg-light-200 animate-zoom-in">
            <Header title="Customers" description="Manage your customer base"/>

            <main className="px-4 md:px-8 lg:px-10 pt-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Toolbar */}
                    <div
                        className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-5 border-b border-gray-100">
                        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                            <div className="relative w-full sm:w-64">
                                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                     fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                </svg>
                                <input value={search} onChange={throttle(e => setSearch(e.target.value), 500)}
                                       placeholder="Search..."
                                       className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                            </div>
                            <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)}
                                    className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                <option value={ALL_COUNTRY}>All Countries</option>
                                {[ALL_COUNTRY, ...new Set(customers.map(c => c.country))].filter(c => c !== ALL_COUNTRY).map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                                    className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                <option value={ALL_STATUS}>All Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}
                                    className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <button onClick={() => {
                            setEditing(undefined);
                            setModalOpen(true);
                        }}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition shrink-0">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
                            </svg>
                            Add Customer
                        </button>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        {showSkeleton ? (
                            <TableSkeleton rows={5}/>
                        ) : (
                            <table className="w-full text-sm">
                                <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Name</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Email</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Phone</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Country</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Bookings</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Spent</th>
                                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Status</th>
                                    <th className="text-right px-5 py-3 font-semibold text-gray-600">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="text-center py-12 text-gray-400">No customers found
                                        </td>
                                    </tr>
                                ) : filtered.map(c => (
                                    <tr key={c.$id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs">
                                                    {c.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-dark-100">{c.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3 text-gray-500">{c.email}</td>
                                        <td className="px-5 py-3 text-gray-500">{c.phone || "—"}</td>
                                        <td className="px-5 py-3 text-gray-500">{c.country}</td>
                                        <td className="px-5 py-3 text-gray-500">{c.totalBookings}</td>
                                        <td className="px-5 py-3 text-gray-500">${c.totalSpent.toLocaleString()}</td>
                                        <td className="px-5 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                                        c.status === "active" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                                                    }`}>
                                                    <span
                                                        className={`w-1.5 h-1.5 rounded-full ${c.status === "active" ? "bg-green-500" : "bg-gray-400"}`}/>
                                                    {c.status === "active" ? "Active" : "Inactive"}
                                                </span>
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <button onClick={() => {
                                                    setEditing(c);
                                                    setModalOpen(true);
                                                }}
                                                        className="p-2 hover:bg-gray-100 rounded-lg transition"
                                                        title="Edit">
                                                    <svg className="w-4 h-4 text-gray-500" fill="none"
                                                         viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round"
                                                              strokeWidth={2}
                                                              d="M11.929 4.929l8.485 8.485M3 21h18M15.727 3.636l-1.414 1.414a3 3 0 000 4.243l8.485 8.485a3 3 0 004.242 0l1.415-1.413a3 3 0 000-4.243L15.727 3.636z"/>
                                                    </svg>
                                                </button>
                                                <button onClick={() => handleDelete(c.$id)}
                                                        className="p-2 hover:bg-red-50 rounded-lg transition"
                                                        title="Delete">
                                                    <svg className="w-4 h-4 text-red-400" fill="none"
                                                         viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round"
                                                              strokeWidth={2}
                                                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-7V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )}
                    </div>

                    <div
                        className="flex items-center justify-between px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
                        <span>Showing {filtered.length} of {data?.total ?? 0} customers</span>
                        <div className="flex items-center gap-1">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1 || isFetching}
                                    className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition">
                                Prev
                            </button>
                            {Array.from({length: data?.totalPages ?? 1}, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                        className={`px-3 py-1 rounded-lg transition ${p === page ? "bg-blue-500 text-white" : "border border-gray-200 hover:bg-gray-50"}`}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(data?.totalPages ?? 1, p + 1))}
                                    disabled={page === (data?.totalPages ?? 1) || isFetching}
                                    className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <CustomerModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSave={handleSave}
                initial={editing}
            />
        </div>
    );
}
