"use client";
import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import MyOrdersSkeleton from "@/components/skeleton/MyOrdersSkeleton";
import { useAppContext } from "@/context/AppContext";
import axios from "axios";
import { PackageOpen } from "lucide-react";
import { HandbagIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const MyOrders = () => {
  const { currency, getToken, user } = useAppContext();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/order/list", {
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
    if (user) {
      fetchOrders();
    }
  }, [user]);

  return (
    <>
      <Navbar />
      <div className="flex flex-col justify-between px-6 md:px-16 lg:px-32 py-6 min-h-screen">
        <div className="space-y-5">
          {loading ? (
            <MyOrdersSkeleton />
          ) : (
            <>
              <h2 className="text-lg font-medium mt-6">My Orders</h2>
              <div className="border-t border-gray-300 text-sm">
                {orders.map((order, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:items-center md:flex-row gap-5 justify-between p-5 border-b border-gray-300"
                  >
                    <div className="flex-1 flex max-sm:flex-col sm:items-center gap-5 max-w-80">
                      <Image
                        className="max-w-16 max-h-16 object-cover"
                        src={assets.box_icon}
                        alt="box_icon"
                      />
                      <p className="flex flex-col gap-3">
                        <span className="font-medium text-base line-clamp-2">
                          {order.items
                            .map(
                              (item) =>
                                item.product.name + ` x ${item.quantity}`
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
                        <span className="line-clamp-1">
                          {order.address.street}
                        </span>
                        <span className="line-clamp-1">
                          {`${order.address.city}, ${order.address.state}`}
                        </span>
                        <span className="line-clamp-1">
                          {order.address.phone}
                        </span>
                        <span className="line-clamp-1">
                          {order.address.email}
                        </span>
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

                {orders.length === 0 && (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center py-20 space-y-1">
                      <PackageOpen className="w-16 h-16 stroke-1 mb-3" />
                      <h2 className="text-lg font-medium text-gray-700">
                        No orders yet
                      </h2>
                      <p className="text-sm text-gray-500">
                        Your orders will appear here once you make purchases
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MyOrders;
