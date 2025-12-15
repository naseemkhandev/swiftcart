"use client";
import { assets } from "@/assets/assets";
import OrdersSkeleton from "@/components/skeleton/seller/OrdersSkeleton";
import { useAppContext } from "@/context/AppContext";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PackageOpen } from "lucide-react";

const Orders = () => {
  const { currency, getToken, user } = useAppContext();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSellerOrders = async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get("/api/order/seller-orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setOrders(data.orders.reverse());
        setLoading(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    // if (user) {
    fetchSellerOrders();
  }, []);

  return (
    <div className="flex-1 grow overflow-auto flex flex-col justify-between text-sm">
      {loading ? (
        <OrdersSkeleton />
      ) : orders.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-20 space-y-1">
            <PackageOpen className="w-16 h-16 stroke-1 mb-3" />
            <h2 className="text-lg font-medium text-gray-700">No orders yet</h2>
            <p className="text-sm text-gray-500">
              Your orders will appear here once customers make purchases
            </p>
          </div>
        </div>
      ) : (
        <div className="md:p-10 p-4 space-y-5">
          <h2 className="text-lg font-medium">Orders</h2>
          <div className="rounded-md border-t">
            {orders.map((order, index) => (
              <div
                key={index}
                className="flex flex-col md:items-center md:flex-row gap-5 justify-between py-5 border-b"
              >
                <div className="flex-1 flex sm:items-center max-sm:flex-col gap-5 max-w-80">
                  <Image
                    className="max-w-16 max-h-16 object-cover"
                    src={assets.box_icon}
                    alt="box_icon"
                  />
                  <p className="flex flex-col gap-3">
                    <span className="font-medium text-base line-clamp-2">
                      {order.items
                        .map(
                          (item) => item.product.name + ` x ${item.quantity}`
                        )
                        .join(", ")}
                    </span>
                    <span>Items : {order.items.length}</span>
                  </p>
                </div>
                <div className="flex items-center max-w-72 w-full">
                  <p className="text-left w-full">
                    <span className="font-medium line-clamp-1">
                      {order.address.firstName} {order.address.lastName}
                    </span>
                    <span className="line-clamp-1">{order.address.street}</span>
                    <span className="line-clamp-1">
                      {`${order.address.city}, ${order.address.state}`}
                    </span>
                    <span className="line-clamp-1">{order.address.phone}</span>
                    <span className="line-clamp-1">{order.address.email}</span>
                  </p>
                </div>
                <p className="font-medium">
                  {currency}
                  {order.amount?.toFixed(2)}
                </p>
                <div>
                  <p className="flex flex-col">
                    <span>
                      Method :{" "}
                      <span
                        className={
                          order.paymentMethod === "COD"
                            ? "text-blue-600 font-semibold"
                            : "text-purple-600 font-semibold"
                        }
                      >
                        {order.paymentMethod}
                      </span>
                    </span>
                    <span>
                      Date : {new Date(order.date).toLocaleDateString()}
                    </span>
                    <span>
                      Payment :{" "}
                      <span
                        className={
                          order.payment
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }
                      >
                        {order.payment ? "Completed" : "Pending"}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
