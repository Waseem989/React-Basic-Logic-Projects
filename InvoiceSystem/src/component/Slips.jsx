import React from "react";
import { useInvoices } from "../context/ProductContext";



const Slip = () => {
  const { invoices } = useInvoices();

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Invoice History
      </h1>

      {invoices.length === 0 ? (
        <p className="text-gray-500">
          No invoices generated yet.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">

          {invoices.map((invoice) => (
            <div
              key={invoice.id}
              className="bg-white border rounded-xl shadow-md p-5"
            >

              {/* Invoice Header */}
              <div className="flex justify-between border-b pb-3">
                <div>
                  <h2 className="font-bold text-lg">
                    Invoice
                  </h2>

                  <p className="text-sm text-gray-500">
                    {invoice.invoiceNumber}
                  </p>
                </div>

                <p className="text-xs text-gray-500">
                  {invoice.date}
                </p>
              </div>

              {/* Products */}
              <div className="py-4 space-y-3">

                {invoice.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm"
                  >
                    <div>
                      <p className="font-semibold">
                        {item.name}
                      </p>

                      <p className="text-gray-500">
                        {item.qty} × ${item.sellingPrice}
                      </p>
                    </div>

                    <p className="font-semibold">
                      ${item.total.toLocaleString()}
                    </p>
                  </div>
                ))}

              </div>

              {/* Invoice Footer */}
              <div className="border-t pt-4">

                <div className="flex justify-between text-sm">
                  <span>Total Items</span>
                  <span>{invoice.totalItems}</span>
                </div>

                <div className="flex justify-between font-bold text-lg mt-3">
                  <span>Grand Total</span>

                  <span className="text-blue-600">
                    ${invoice.totalAmount.toLocaleString()}
                  </span>
                </div>

              </div>

              <button className="bg-blue-400 w-full rounded-2xl font-extrabold transition active:scale-95"> Edit</button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default Slip;