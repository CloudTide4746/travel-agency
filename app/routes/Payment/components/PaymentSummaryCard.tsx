import type {OrderPriceSummary} from "./orderTypes";
import {toast} from "sonner";

type PaymentSummaryCardProps = {
    summary: OrderPriceSummary;
};

const PaymentSummaryCard = ({summary}: PaymentSummaryCardProps) => {
    return (
        <aside className="rounded-2xl border border-light-400 bg-white p-5 shadow-300 lg:sticky lg:top-8">
            <div className="flex items-start justify-between gap-4 border-b border-light-400 pb-5">
                <div>
                    <p className="text-sm font-semibold text-primary-100">Payment summary</p>
                    <h2 className="mt-1 text-xl font-bold text-dark-100">Amount due</h2>
                </div>
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-500">
                    {summary.paymentStatus}
                </span>
            </div>

            <div className="mt-5 flex flex-col gap-4">
                <SummaryRow label="Travelers" value={`${summary.travelers}`}/>
                <SummaryRow label="Price per person" value={`$${summary.pricePerPerson}`}/>
                <SummaryRow label="Service fee" value={`$${summary.serviceFee}`}/>
            </div>

            <div className="my-5 border-t border-dashed border-light-400"/>

            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">Total</p>
                    <p className="text-xs text-gray-500">Taxes and fees included</p>
                </div>
                <p className="text-3xl font-bold text-dark-100">${summary.total}</p>
            </div>

            <button
                type="button"
                className="mt-6 w-full rounded-xl bg-primary-100 px-5 py-4 text-base font-bold text-white transition duration-200 hover:bg-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100/20 active:scale-[0.98]"
                onClick={() => {
                    toast.success("Order Confirmed,Navigating to payment page");
                }}
            >
                Pay Now
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                Payment logic is intentionally left empty for your data flow.
            </p>
        </aside>
    );
};

const SummaryRow = ({label, value}: { label: string; value: string }) => (
    <div className="flex items-center justify-between gap-4 text-sm">
        <span className="text-gray-500">{label}</span>
        <span className="font-semibold text-dark-100">{value}</span>
    </div>
);

export default PaymentSummaryCard;
