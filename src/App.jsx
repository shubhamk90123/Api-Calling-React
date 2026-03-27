import React from "react";
import { fetchPhotos } from "./api/mediaApi";

const App = () => {
  async function getPhotos() {
    await fetchPhotos();
  }

  return (
    <div className="h-screen w-full bg-gray-950 text-white">
      <button
        onClick={async () => {
          const data = await fetchPhotos("cat");
          console.log(data.results);
        }}
      >
        Click
      </button>
    </div>
  );
};

export default App;
