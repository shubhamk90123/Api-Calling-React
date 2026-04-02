import { useDispatch, useSelector } from "react-redux";
import { fetchGifs, fetchPhotos, fetchVideos } from "../api/mediaApi";
import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useEffect } from "react";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  let dispatch = useDispatch();

  useEffect(
    function () {
      const getData = async () => {
        const trimmedQuery = query.trim();
        if (!trimmedQuery) {
          dispatch(setResults([]));
          return;
        }

        try {
          dispatch(setLoading());
          let data = [];
          if (activeTab == "photos") {
            let response = await fetchPhotos(trimmedQuery);
            data = response.results.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.full,
              src: item.urls.full,
              url: item.links.html,
            }));
          }
          if (activeTab == "videos") {
            let response = await fetchVideos(trimmedQuery);
            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files?.[0]?.link || "",
              url: item.url,
            }));
          }
          if (activeTab == "gif") {
            let response = await fetchGifs(trimmedQuery);

            data = response.data.map((item) => ({
              id: item.id,
              type: "gif",
              title: item.title,
              thumbnail: item.images?.fixed_width_small_still?.url || "",
              src: item.images?.original?.url || "",
              url: item.url,
            }));
          }

          dispatch(setResults(data));
        } catch (error) {
          dispatch(setError(error?.message || "Failed to fetch media"));
        }
      };

      getData();
    },
    [query, activeTab, dispatch],
  );

  if (error) {
    return <h1>Error</h1>;
  }
  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className=" flex justify-center w-full flex-wrap gap-6 overflow-auto">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <a target="_blank" href={item.url}>
              {" "}
              <ResultCard item={item} />
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;
