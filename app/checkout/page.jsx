import OrderSummary from "./_components/OrderSummary";
import PaymentDetails from "./_components/PaymentDetails";

const CheckoutPage = () => {
  return (
    <div className="w-full max-w-7xl mx-auto p-5 flex flex-col lg:flex-row gap-8 h-screen overflow-auto">
      <div className="flex-1 w-full md:pr-5">
        <OrderSummary />
      </div>

      <div className="flex-1 w-full">
        <PaymentDetails />
      </div>
    </div>
  );
};

export default CheckoutPage;
