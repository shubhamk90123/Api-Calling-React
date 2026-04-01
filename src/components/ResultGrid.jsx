import { useDispatch, useSelector } from "react-redux";
import { fetchGifs, fetchPhotos, fetchVideos } from "../api/mediaApi";
import {
  setQuery,
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useEffect } from "react";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loadind, error } = useSelector(
    (store) => store.search,
  );

  useEffect(function () {}, []);

  const getData = async () => {
    if (activeTab == "photos") {
      const data = await fetchPhotos(query);
      console.log(data.results);
    }
  };

  return (
    <div>
      <button
        onClick={() => {
          getData();
        }}
      >
        Get Data
      </button>
    </div>
  );
};

export default ResultGrid;
