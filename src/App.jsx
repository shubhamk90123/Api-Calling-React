import React from "react";
// cspell: disable-next-line
import { fetchGifs, fetchPhotos, fetchVideos } from "./api/mediaApi";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";

const App = () => {
  return (
    <div className="h-screen w-full bg-gray-950 text-white">
      <SearchBar />
      <Tabs />

      {/* <button
        className="ml-10 bg-gray-700 h-10 w-25 rounded-xl active:scale-95 cursor-pointer "
        onClick={async () => {
          const data = await fetchPhotos("cat");
          console.log(data.results);
        }}
      >
        Get Photos
      </button>
      <button
        className="m-10 bg-gray-700 h-10 w-25 rounded-xl active:scale-95 cursor-pointer "
        onClick={async () => {
          const data = await fetchVideos("dog");
          console.log(data.videos);
        }}
      >
        Get Videos
      </button>
      <button
        className="m-10 bg-gray-700 h-10 w-25 rounded-xl active:scale-95 cursor-pointer "
        onClick={async () => {
          const data = await fetchGifs("dog");
          console.log(data.data);
        }}
      >
        Get Gifs
      </button> */}
    </div>
  );
};

export default App;
