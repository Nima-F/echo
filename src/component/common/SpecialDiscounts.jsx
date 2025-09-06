import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import axios from "../services/api";
import "swiper/css";
import Icon from "../Icon/icons";

function SpecialDiscounts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="bg-yellow-400 rtl rounded-2xl p-6 max-w-[1160px] ml-[180px]  flex items-center gap-6">
      <div className="flex flex-col justify-center items-start gap-3 max-w-[140px] flex-shrink-0">
        <div className="">
          <Icon icon={"dokme"} />
        </div>
        <span className="text-black text-lg font- text-right leading-tight">
          تخفیفات <br /> ویژه
        </span>
        <a
          href="#"
          className="text-black text-sm font-semibold hover:underline text-right"
        >
          مشاهده همه
        </a>
      </div>

      <div className="flex-1 mr-[-100px]">
        <Swiper
          slidesPerView="auto"
          freeMode={true}
          className="!mr-[500px] "
        >
          {Array.isArray(products) &&
            products.slice(11, 16).map((product) => (
              <SwiperSlide
                key={product.id}
                className="bg-white rounded-xl p-3 h-[350px]  w-[200px] shadow-2xl text-center "
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-[1100px] h-[180px] object-contain mb-2"
                />
                <p className="text-sm h-10 overflow-hidden mb-2">
                  {product.title}
                </p>
                <p className="font-bold text-end mb-2">
                  {product.price.toLocaleString()} تومان
                </p>
                <button className="absolute bottom-3 left-[400px] px-3 py-1 rounded text-black transition">
                  <Icon icon={"sabad"} />
                </button>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SpecialDiscounts;
