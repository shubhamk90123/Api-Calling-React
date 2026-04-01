import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActionTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photo", "videos", "GIF"];

  const dispatch = useDispatch();

  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className=" flex gap-10 p-10">
      {tabs.map(function (elem, idx) {
        return (
          <button
            onClick={() => {
              dispatch(setActionTab(elem));
            }}
            className={`${activeTab == elem ? "bg-blue-700" : "bg-gray-700"}  px-5 py-2 cursor-pointer active:scale-95 rounded-xl uppercase `}
            key={idx} 
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
