import React from "react";
import { roomsDummyData } from "../assets/assets";
import HotelCard from "./HotelCard";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
const Featureddestination = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center px-6 md:px-6 lg:px-24 bg-slate-50 py-20">
      <Title
        title="feature destination"
        subTitle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxuary and unforgottable experience"
      />
      <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
        {roomsDummyData.slice(0, 4).map((room, index) => (
          <HotelCard key={roomsDummyData._id} room={room} index={index} />
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/rooms");
          scrollTo(0, 0);
        }}
        className="mt-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer"
      >
        {" "}
        view All Destinations
      </button>
    </div>
  );
};

export default Featureddestination;
