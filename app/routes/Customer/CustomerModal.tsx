import React, {useState, useEffect} from "react";
import type {Customer} from "~/index";

interface Props {
    open: boolean;
    onClose: () => void;
    onSave: (data: Omit<Customer, "$id" | "$createdAt" | "$updatedAt">) => void;
    initial?: Customer;
}

const COUNTRIES = [
    "United States", "United Kingdom", "China", "Japan", "South Korea",
    "Germany", "France", "Italy", "Spain", "Australia", "Canada", "Singapore",
    "Thailand", "Indonesia", "Malaysia", "India", "Brazil", "Mexico", "Other",
];

export default function CustomerModal({open, onClose, onSave, initial}: Props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [country, setCountry] = useState("");
    const [status, setStatus] = useState<"active" | "inactive">("active");

    useEffect(() => {
        if (initial) {
            setName(initial.name);
            setEmail(initial.email);
            setPhone(initial.phone);
            setCountry(initial.country);
            setStatus(initial.status);
        } else {
            setName(""); setEmail(""); setPhone(""); setCountry(""); setStatus("active");
        }
    }, [initial, open]);

    if (!open) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !country) return;
        onSave({name, email, phone, country, status, totalBookings: 0, totalSpent: 0});
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}/>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-zoom-in">
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-dark-100">
                        {initial ? "Edit Customer" : "Add Customer"}
                    </h2>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition">
                        <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} required
                                placeholder="John Doe"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                                placeholder="john@example.com"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <input value={phone} onChange={e => setPhone(e.target.value)}
                                placeholder="+1 234 567 890"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                            <select value={country} onChange={e => setCountry(e.target.value)} required
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                <option value="">Select country</option>
                                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select value={status} onChange={e => setStatus(e.target.value as "active" | "inactive")}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={onClose}
                            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">
                            Cancel
                        </button>
                        <button type="submit"
                            className="px-5 py-2 text-sm bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition">
                            {initial ? "Update" : "Create"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
