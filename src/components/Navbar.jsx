import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className=" flex justify-between items-center text-center p-5 bg-blue-900 text-2xl font-semibold">
      Media
      <div className="flex items-center  gap-5">
        <Link
          className="text-lg px-4 py-2 font-medium bg-white text-black rounded-xl active:scale-95 "
          to="/"
        >
          {" "}
          Search
        </Link>
        <Link
          className="text-lg px-4 py-2 font-medium bg-white text-black rounded-xl active:scale-95 "
          to="/collection"
        >
          {" "}
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
