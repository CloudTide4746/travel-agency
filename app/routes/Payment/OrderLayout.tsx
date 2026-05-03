import OrderDetailSection from "./components/OrderDetailSection";
import OrderHeader from "./components/OrderHeader";
import PaymentSummaryCard from "./components/PaymentSummaryCard";
import TripOrderCard from "./components/TripOrderCard";
import {orderPriceSummary, orderTripPreview} from "./components/orderMock";

const OrderLayout = () => {
    return (
        <main className="min-h-screen bg-light-200 pb-16">
            <div className="wrapper py-8 md:py-10">
                <OrderHeader orderId={orderPriceSummary.orderId}/>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
                    <div className="flex min-w-0 flex-col gap-6">
                        <TripOrderCard trip={orderTripPreview}/>
                        <OrderDetailSection trip={orderTripPreview}/>
                    </div>
                    <PaymentSummaryCard summary={orderPriceSummary}/>
                </div>
            </div>
        </main>
    );
};

export default OrderLayout;
