import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const dispatch = useDispatch();

  const collection = useSelector((state) => state.collection.items);

  const removeAllCollection = () => {
    dispatch(clearCollection());
  };
  return (
    <div className="overflow-auto px-5 py-2">
      <div className="flex justify-between items-center py-4">
        <h2 className="text-2xl font-bold">Your Collection</h2>
        <button
          onClick={() => {
            removeAllCollection();
          }}
          className="bg-red-600 px-4 py-2 text-lg rounded-xl font-bold cursor-pointer active:scale-95"
        >
          Clear Collection
        </button>
      </div>

      <div className=" flex w-full flex-wrap gap-6  mt-5">
        {collection.map((item, idx) => {
          return (
            <div key={idx}>
              <CollectionCard item={item} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionPage;
