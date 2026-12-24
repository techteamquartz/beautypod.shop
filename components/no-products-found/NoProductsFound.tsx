import React from "react";

const NoProductsFound = () => {
  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* No Products Found Component */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            {/* Icon */}
            <div className="mb-6 p-6 bg-gray-50 rounded-full">
              <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              No Products Found
            </h3>
            <p className="text-gray-500 mb-8 max-w-md">
              We couldn't find any products matching your search criteria. Try
              adjusting your filters or browse our full collection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoProductsFound;
