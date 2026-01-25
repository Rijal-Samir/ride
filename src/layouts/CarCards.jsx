import React from "react";
import { IoIosSpeedometer } from "react-icons/io";
import { BsFillFuelPumpFill, BsFillGrid1X2Fill } from "react-icons/bs";

const CarCard = ({ car, onRentClick }) => {
  // Extract base price without modifying original car object
  const basePrice = car.price; // "$80/day" as string
  // Optionally, you can parse it to number if you want calculations
  // const basePriceNumber = parseInt(car.price.replace('$', ''));

  return (
    <div className="bg-white rounded-2xl shadow p-4 max-w-sm w-full space-y-2">
      <img
        src={car.image?.url} // Safe check if image exists
        alt={car.name}
        className="h-48 object-contain w-full bg-gray-200 rounded-md"
      />
      <h3 className="text-lg font-bold mt-3">{car.name}</h3>
      {/* Keep price display stable */}
      <p className="text-red-500 font-semibold">{basePrice}/day</p>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>
          <IoIosSpeedometer className="inline pr-1.5" size={24} />
          {car.carAvg}
        </span>
        <span>
          <BsFillGrid1X2Fill className="inline pr-1.5" size={19} />
          {car.carType}
        </span>
        <span>
          <BsFillFuelPumpFill className="inline pr-1.5" size={20} />
          {car.fuelType}
        </span>
      </div>

      <button
        className="mt-2 w-full bg-red-500 text-white rounded-md py-1.5 hover:bg-red-600 transition"
        onClick={() => onRentClick(car)}
      >
        Rent Now
      </button>
    </div>
  );
};

export default CarCard;
