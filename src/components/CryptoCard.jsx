import React from "react";

const CryptoCard = ({ coin }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-all">
      <div className="flex items-center gap-3">
        <img src={coin.image} alt={coin.image} className="w-10 h-10" />
        <div>
          <h2 className="font-semibold">
            {coin.name} ({coin.symbol.toUpperCase()})
          </h2>
          <p className="text-sm text-gray-400">
            ${coin.current_price.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CryptoCard;
