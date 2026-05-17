import React from "react";
import GlassItem from "./GlassItem";

const GlassesList = (props) => {
  const { glassesData, setSelectedGlass } = props;
  return (
    <div
      className="
        mt-10
        bg-white
        w-[80%]
        mx-auto
        p-5
        rounded-lg
        flex
        flex-wrap
        justify-center
        gap-5
      "
    >
      {glassesData.map((glass) => {
        return (
          <GlassItem
            key={glass.id}
            glass={glass}
            setSelectedGlass={setSelectedGlass}
          />
        );
      })}
    </div>
  );
};

export default GlassesList;
