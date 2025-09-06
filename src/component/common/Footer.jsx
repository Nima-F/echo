import Icon from "../Icon/icons";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-9" dir="rtl">
      <div className="flex gap-24  justify-center mb-8">
        {[
          { src: "/galb.png", label: "ارائه بهترین خدمات" },
          { src: "/cars.png", label: "ارسال سریع به سراسر ایران" },
          { src: "/phone.png", label: "پشتیبانی 24 ساعته" },
          { src: "/box.png", label: "7 روز ضمانت بازگشت" },
          { src: "/Neshan.png", label: "ضمانت اصالت کالا" },
        ].map((item) => (
          <div className="flex flex-col items-center">
            <img src={item.src} alt={item.label} className="h-[95px] mb-4" />
            <p className="text-sm">{item.label}</p>
          </div>
        ))}
      </div>

      <hr className="border-gray-700 mb-8 mx-12" />

      <div className="flex gap-32 mb-20 mx-36 text-xl">
        <div className="text-gray-300 space-y-3">
          <div className="flex items-center ">
            <span>09125854944</span>
            <div className="relative left-[255px] top-[60px]">
              <Icon icon={"logo"} />
            </div>
            <span className="relative left-[230px]">
              <Icon icon="call" />
            </span>
          </div>
          <div className="flex items-center ">
            <span className="mt-[-45px]">021-3266641</span>
            <span className="relative left-[155px] bottom-[25px]">
              <Icon icon="cellphone" />
            </span>
          </div>
          <div className="flex items-center ">
            <span className="mt-[-40px]">همدان، خیابان جمهوری، پاساژ سعیدیه، پلاک 290</span>
            <span className="relative left-[428px] bottom-[20px]">
              <Icon icon="map" />
            </span>
          </div>
          <div className="flex items-center ">
            <span className="mt-[-35px]">شنبه تا پنجشنبه از ساعت 10:00 تا 21:00</span>
            <span className="relative left-[368px] bottom-[17px]">
              <Icon icon="time" />
            </span>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4">خدمات مشتریان</h3>
          <ul className="space-y-2 text-gray-300">
            <li className=" hover:text-slate-500 ">درباره ما</li>
            <li className=" hover:text-slate-500 ">قوانین</li>
            <li className=" hover:text-slate-500 ">سوالات متداول</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">لینک‌های مفید</h3>
          <ul className="space-y-2 text-gray-300">
            <li className=" hover:text-slate-500 ">درباره ما</li>
            <li className=" hover:text-slate-500 ">قوانین</li>
            <li className=" hover:text-slate-500 ">سوالات متداول</li>
          </ul>
        </div>
      </div>

      <hr className="border-gray-700 mb-8 ml-12 mr-[220px]" />

      <div className="flex justify-between items-start mx-12 mb-8">
        <div className="max-w-xl">
          <h4 className="flex font-bold text-yellow-400 text-2xl mt-[-54px] mb-5">
            <p className="text-gray-300 ml-[4px] text-2xl">درباره</p> آکواسپورت
          </h4>
          <p className="text-xl text-gray-300 leading-7">
            فروشگاه آکو اسپرت افتخار عرضه حضوری و مجازی محصولات متنوع کوهنوردی،
            طبیعت‌گردی و لوازم آفرود با قیمت بسیار مناسب، کیفیت مطلوب و
            فراهم‌سازی بستری مطمئن جهت خرید آسان و با رضایت کامل مشتریان عزیز
            این مجموعه را در کارنامه خود دارد.
          </p>
        </div>

        <div className="flex gap-4">
          <img src="/Rectangle 116.png" alt="" className="" />
          <img src="/Rectangle 117.png" alt="" className="" />
          <img src="/Rectangle 115.png" alt="" className="" />
        </div>
      </div>

      <hr className="border-gray-700 mb-8 mx-12" />

      <div className="text-center text-gray-500 text-lg">
        تمامی حقوق برای
        <span className="font-semibold text-xl">Ako Sport</span> محفوظ است.
      </div>
    </footer>
  );
};

export default Footer;
