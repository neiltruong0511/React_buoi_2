import React from "react";

const GlassItem = (props) => {
  const { glass: glass, setSelectedGlass } = props;
  return (
    <button
      onClick={() => setSelectedGlass(glass)}
      className="
        border
        p-2
        rounded
        hover:scale-110
        duration-200
      "
    >
      <img src={glass.url} alt="" className="w-[100px]" />
    </button>
  );
};

export default GlassItem;
