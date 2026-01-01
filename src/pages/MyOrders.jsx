import React, { useEffect, useState } from "react";
import { dummyOrders } from "../assets/assets";

function MyOrders() {
  // 1. Fixed state naming (lowercase 'm')
  const [myOrders, setMyOrders] = useState([]);

  const fetchOrders = () => {
    setMyOrders(dummyOrders);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="mt-12 pb-16">
      <div>
        <p className="text-2xl font-medium md:text-3xl">My Orders</p>
      </div>
      {myOrders.map((order, orderIndex) => (
        <div
          key={orderIndex}
          className="my-8 border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl"
        >
          <p className="flex justify-between items-center gap-6 border-b pb-3 mb-3 text-gray-700">
            <span>Orders ID: {order._id}</span>
            <span>Payment: {order.paymentType}</span>
            <span>Total Amount: ${order.amount}</span>
          </p>

          {/* 2. Added RETURN here (using parentheses instead of curly braces) */}
          {order.items.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className={`relative bg-white text-gray-800/70 ${
                order.items.length !== itemIndex + 1 ? "border-b" : ""
              } border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 w-full`}
            >
              <div className="flex items-center mb-4 md:mb-0">
                <div className="p-2 border border-gray-100 rounded-lg">
                  <img
                    src={item.product.image[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-medium text-gray-900">
                    {item.product.name}
                  </h2>
                  <p className="text-sm">{item.product.category}</p>
                </div>
              </div>

              <div className="text-sm font-medium">
                <p>Quantity: {item.quantity || "1"}</p>
                <p>
                  Status:{" "}
                  <span className="text-indigo-600">{order.status}</span>
                </p>
                <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>

              <p className="text-lg font-semibold text-gray-900">
                Amount: ${item.product.offerPrice * (item.quantity || 1)}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
