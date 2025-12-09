import React from "react";
import Container from "./Container";
import "../App.css";
import bannerImg1 from "../assets/vector1.png";
const Banner = ({ counts }) => {
  return (
    <Container>
      <div className="flex flex-col lg:flex-row gap-5   items-center justify-between my-10  mx-auto">
        <div
          className="relative w-[100%] lg:[50%] h-[150px] lg:h-[250px] bg-gradient-to-br
              from-[#632EE3] to-[#9F62F2] border-none rounded-xl"
        >
          <div className="absolute left-[37%] top-[35%] text-center space-y-5">
            <h1 className=" text-white lg:text-4xl">In Progress</h1>
            <span className="text-3xl lg:text-5xl text-center font-bold text-white">
              {counts?.InProgress || 0}
            </span>
          </div>
          <img src={bannerImg1} alt="" />
          <img
            className="absolute transform scale-x-[-1] top-0 right-0"
            src={bannerImg1}
            alt=""
          />
        </div>
        <div className="relative w-[100%] lg:[50%] h-[150px] lg:h-[250px]  bg-gradient-to-br from-[#54CF68] to-[#00827A] border-none rounded-xl">
          <div className="absolute left-[39%] top-[35%] text-center space-y-5">
            <h1 className=" text-white lg:text-4xl">Resolved</h1>
            <span className="text-3xl lg:text-5xl text-center font-bold text-white">
              {counts?.Resolved || 0}
            </span>
          </div>
          <img className="top-0 left-0" src={bannerImg1} alt="" />
          <img
            className="absolute transform scale-x-[-1] top-0 right-0"
            src={bannerImg1}
            alt=""
          />
        </div>
        <div></div>
      </div>
    </Container>
  );
};

export default Banner;
