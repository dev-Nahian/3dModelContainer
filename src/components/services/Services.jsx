import "./services.css";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Shape from "../hero/Shape";
import ComputerModelContainer from "./computer/ComputerModelContainer";
import PlayStationModelContainer from "./console/PlayStationModelContainer";

const Services = () => {
  return (
    <div className="services">
      <div className="sSection left"></div>
      <div className="sSection right">
        {/* <ComputerModelContainer /> */}
        <PlayStationModelContainer />
      </div>
    </div>
  );
};

export default Services;
