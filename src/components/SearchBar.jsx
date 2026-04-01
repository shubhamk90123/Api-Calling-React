import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setActionTab, setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("cat");

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    // dispatch(setActionTab())
    setText("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-5 bg-gray-900 p-10"
      >
        <input
          required
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          type="text"
          className="border-2 w-full px-4 py-2 text-xl rounded-xl outline-none "
          placeholder="Search anything..."
        />
        <button className="border-2 active:scale-95 px-4 py-2 text-xl cursor-pointer rounded-xl outline-none">
          submit
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
