import React from "react";
import GlassInfo from "./GlassInfo.jsx";

const Model = (props) => {
  const { selectedGlass } = props;
  return (
    <div className="flex justify-center gap-20 flex-wrap">
      {/* Before */}
      <img src="/model.jpg" alt="" className="w-[300px] rounded-lg" />

      {/* After */}
      <div className="relative">
        {/* Model */}
        <img src="/model.jpg" alt="" className="w-[300px] rounded-lg" />

        {/* glasses */}
        <img
          src={selectedGlass.url}
          alt=""
          className="
            absolute
            top-[75px]
            left-[60px]
            w-[180px]
            opacity-70
            mix-blend-multiply
          "
        />

        {/* info */}
        <GlassInfo selectedGlass={selectedGlass} />
      </div>
    </div>
  );
};

export default Model;
