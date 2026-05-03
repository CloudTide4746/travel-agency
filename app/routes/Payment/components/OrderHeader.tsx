type OrderHeaderProps = {
    orderId: string;
};

const OrderHeader = ({orderId}: OrderHeaderProps) => {
    return (
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-100">Checkout</p>
                <h1 className="mt-2 text-3xl font-bold text-dark-100 md:text-4xl">Confirm your order</h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-700 md:text-base">
                    Review the trip highlights and payment summary before completing this booking.
                </p>
            </div>

            <div className="w-fit rounded-xl border border-light-400 bg-white px-4 py-3 shadow-400">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-gray-500">Order ID</p>
                <p className="mt-1 text-sm font-semibold text-dark-100">{orderId}</p>
            </div>
        </header>
    );
};

export default OrderHeader;
