import React from "react";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { FaGear } from "react-icons/fa6";
import { IoLocationSharp, IoSpeedometerSharp } from "react-icons/io5";
import { MdAirlineSeatReclineNormal } from "react-icons/md";
import { Calendar } from "lucide-react";

const AllRentalCard = ({ car }) => {
  const carData = car?.car;

  return (
    <div className="bg-[#1E2939] text-start p-6 rounded-xl shadow-lg mt-5 transition-all duration-300 hover:shadow-2xl">
      <div className="space-y-4">
        {/* Car Image */}
        <img
          src={carData?.image || "/fallback-car.jpg"}
          alt={carData?.name || "Car"}
          className="w-full h-48 object-cover rounded-lg hover:scale-105 transition duration-300"
        />

        {/* Car Name */}
        <h5 className="text-2xl font-bold tracking-tight text-white pt-2">
          {carData?.name || "Car Name"}
        </h5>

        {/* Category / Location */}
        <p className="flex items-center gap-2 text-sm text-gray-300">
          <IoLocationSharp className="text-[#facc15]" />
          {carData?.category || "Category"}
        </p>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white mt-4">
          {/* Left Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <IoSpeedometerSharp />
              <p>25,100 miles</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <BsFillFuelPumpFill />
              <p>{carData?.fuelType || "Fuel"}</p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Calendar className="w-4 h-4 text-yellow-400" />
              <span className="text-white">Pickup:</span>
              <p className="text-[#F2F2F2] font-medium ml-2">
                {car?.pickupDate
                  ? new Date(car.pickupDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "2-digit",
                    })
                  : "N/A"}
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <FaGear />
              <p>Automatic</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MdAirlineSeatReclineNormal />
              <p>7 seats</p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Calendar className="w-4 h-4 text-yellow-400" />
              <span className="text-white">Drop:</span>
              <p className="text-[#F2F2F2] font-medium ml-2">
                {car?.dropDate
                  ? new Date(car.dropDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "2-digit",
                    })
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Price Footer */}
        <div className="w-full flex justify-between items-center pt-6 border-t border-gray-600 mt-4">
          <span className="flex items-center gap-2 text-[#F2F2F2]">
            <h2 className="text-sm">From</h2>
            <h1 className="text-xl font-bold">₹ {carData?.rate || "0"}</h1>
          </span>
        </div>
      </div>
    </div>
  );
};

export default AllRentalCard;
