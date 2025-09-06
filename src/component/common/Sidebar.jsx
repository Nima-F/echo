import { useEffect, useState } from "react";
import axios from "../services/api";
import Icon from "../Icon/icons";
import "animate.css";
const Sidebar = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <div className="p-5 font-tahoma rtl">
        <p className=" text-center text-[30px] mb-8">محصولات محبوب</p>
        <div className="flex gap-20 mb-12 mr-[189px]">
          {products.slice(0, 6).map((product) => (
            <div key={product.id} className="text-center w-28 ">
              <div className="rounded-full bg-gradient-to-r from-slate-400 to-yellow-200 w-[150px] h-[150px] mx-auto mb-2 shadow-2xl flex items-center justify-center bg-gray-200/40 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-[90px] max-h-full object-contain"
                />
              </div>
              <p className="text-sm truncate">{product.title}</p>
            </div>
          ))}
        </div>
        <p className="mb-6 font-semibold mr-[190px]">جدیدترین محصولات</p>
        <button className="justify-start mr-[1280px] hover:text-slate-500 transition">
          بیشتر
        </button>
        <div className="flex gap-[40px] border-solid mr-[160px]  ">
          {products.slice(6, 11).map((product) => (
            <div
              key={product.id}
              className=" border-gray-800 bg-orange-400 rounded-2xl p-3 w-[200px] flex-shrink-0 shadow-2xl bg-white text-center"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[180px] object-contain mb-2"
              />
              <p className="text-sm h-10 overflow-hidden mb-2">
                {product.title}
              </p>
              <p className="font-bold text-end">
                {product.price.toLocaleString()} تومان
              </p>
              <button className="relative bottom-7 left-16 px-3 py-1 rounded text-black  transition">
                <Icon icon={"basket"} />
              </button>
            </div>
          ))}
        </div>
        <br />
        <div className="flex gap-5 mt-9 mr-[160px] ">
          <div className="bg-gradient-to-r  from-green-700 to-green-950 p-6 w-[570px] rounded-3xl flex items-center space-x-4 hover:bg-green-400">
            <div className="text-white">
              <h2 className="text-lg font-semibold">
                کوهنوردی آسان با بهترین باتوم‌ها
              </h2>
              <p className="text-sm">بهترین کیفیت برای شما</p>
              <button className="bg-slate-700 text-white py-2 px-4 mt-2 rounded-2xl hover:bg-slate-500 transition">
                مشاهده
              </button>
            </div>
            <img
              src="/batom.png"
              alt="Trekking Poles"
              className="relative right-14 w-[200px] h-[200px] object-cover rounded-md"
            />
          </div>

          <div className="py-[1px] bg-gradient-to-r from-slate-600 to-blue-950 w-[570px] p-6  rounded-3xl flex items-center space-x-12">
            <div className="text-white">
              <h2 className="text-lg font-semibold">
                به راحتی هر چیزی آشپزی کنید!
              </h2>
              <p className="text-sm">با محصولات بویلین</p>
              <button className="bg-gray-700 text-white py-2 px-4 mt-2 rounded-2xl text-center items-center hover:bg-slate-500 transition">
                مشاهده
              </button>
            </div>
            <img
              src="/gablame.png"
              alt="Fire Starter Kit"
              className="relative bottom-3 right-14 w-[200px] h-[200px] object-cover rounded-md"
            />
          </div>
        </div>
      </div>

      <div>
        <div>
          <div></div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
