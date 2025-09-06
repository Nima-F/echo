import { useEffect, useState } from "react";
import axios from "../services/api";

const TravelItems = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-5 font-tahoma rtl">
      <p className="text-center text-[30px] mb-8">با اینا سفرت به راهه!</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg p-6 flex justify-center items-center bg-gradient-to-b from-${item.bgFrom} to-${item.bgTo} text-white shadow-lg`}
          >
            <p className="text-center">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelItems;
