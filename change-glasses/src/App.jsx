import React, { useState } from "react";
import glassesData from "./BT_ChangeGlasses/dataGlasses.json";
import Model from "./BT_ChangeGlasses/Model.jsx";
import GlassesList from "./BT_ChangeGlasses/GlassesList.jsx";

function App() {
  const [selectedGlass, setSelectedGlass] = useState(glassesData[0]);

  return (
    <div
      // Background
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/image/background.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="min-h-screen bg-black/60 backdrop-blur-sm">
        {/* Title */}
        <h1 className="bg-gray-800/40 text-center text-white text-3xl font-bold py-10">
          TRY GLASSES APP ONLINE
        </h1>

        {/* Model */}
        <Model selectedGlass={selectedGlass} />

        {/* Glasses List */}
        <GlassesList
          glassesData={glassesData}
          setSelectedGlass={setSelectedGlass}
        />
      </div>
    </div>
  );
}

export default App;
