import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  return (
    <div className="w-[18vw] h-80 relative bg-white rounded-xl overflow-hidden">
      <div className="h-full">
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-center object-cover"
            src={item.src}
            alt={item.title}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-center object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : (
          ""
        )}
        {item.type == "gif" ? (
          <img
            className="h-full w-full object-center object-cover"
            src={item.src}
            alt={item.title}
          />
        ) : (
          ""
        )}
      </div>

      <div className=" flex justify-between items-center gap-3 w-full px-6 py-6 absolute text-white bottom-0">
        <h2 className="text-lg font-semibold capitalize h-14 overflow-hidden">
          {item.title}
        </h2>
        <button
          onClick={() => {
            addToCollection(item);
          }}
          className="bg-green-800 active:scale-95 cursor-pointer px-3 py-2  rounded-xl font-medium"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
