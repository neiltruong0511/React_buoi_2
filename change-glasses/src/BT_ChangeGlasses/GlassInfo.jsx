import React from "react";

const GlassInfo = (props) => {
  const { selectedGlass } = props;
  return (
    <div className="absolute bottom-0 w-full bg-orange-300/80 p-3">
      <h2 className="font-bold text-lg text-purple-700">
        {selectedGlass.name}
      </h2>

      <p className="font-semibold">${selectedGlass.price}</p>

      <p className="text-sm">{selectedGlass.desc}</p>
    </div>
  );
};

export default GlassInfo;
