import Icons from "../Icon/icons";

const SportsStore = () => {
  return (
    <div className="font-sans bg-white min-h-screen">
      <header className="flex items-center rtl justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center mr-12">
          <Icons icon={"logo"} />
        </div>

        <nav>
          <ul className="flex  space-x-7 -mr-96 font-sans text-xl text-gray-700 text-center ">
            <li>
              <a href="#" className=" hover:text-yellow-500 ml-7 transition">
                درباره ما
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-500 transition">
                فروش ویژه
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-500 transition">
                محصولات
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-500 transition">
                صفحه اصلی
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="group flex ml-10 mb-0.2 h-12 items-center border border-yellow-400  rounded-md px-3 py-1 hover:bg-yellow-400 transition hover:border-yellow-400 hover:text-white">
            <div className="social-icons ">
              <span className="group-hover:hidden flex">
                <Icons icon={"profail"} />
              </span>
              <span className="hidden group-hover:flex">
                <Icons icon={"profail2"} />
              </span>
            </div>
            <p className="text-xl"> ورود / ثبت نام</p>
          </button>
          <button className="relative h-10 ">
            <Icons icon={"sabad"} />
            <span className="absolute -top-0.5 -right-1 bg-yellow-400 text-black text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
              0
            </span>
          </button>
        </div>
      </header>

      <main className="relative bg-gray-50">
        <div className="relative">
          <img
            src="/public/Rectangle 112.png"
            alt=""
            className="w-full max-h-[550px] object-cover brightness-90"
          />

          <div className="absolute inset-0 bg-opacity-10"></div>

          <div className="flex  m-100  left-1/2 transform -translate-x-3/2   w-50">
            <input
              type="text"
              placeholder="...محصول مورد نظر خود را جستجو کنید"
              className="w-[1020px] ml-[250px] mt-[-100px] py-[60px] shadow-xl px-12 text-[30px] text-right rounded-lg shadow-lg text-gray-700 text-lg placeholder-gray-400 focus:outline-yellow-400 focus:ring-2 focus:ring-yellow-300 transition"
            />
            <span className="relative bottom-[40px] left-[-40px]"><Icons icon={"search"}/></span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SportsStore;
