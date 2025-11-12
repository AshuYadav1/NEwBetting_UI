import Image from "next/image";

const Header = () => {
  return (
    <header className="h-auto w-full bg-black text-white px-2 md:px-6 py-4 md:py-6 flex justify-center">
      <div className="h-auto w-full md:h-12 md:w-[70%] flex justify-between items-center">
        <div className="flex justify-between items-center w-full md:w-auto">
          <Image
            src={"/Logo.png"}
            alt="LOGO"
            width={240}
            height={100}
            className="w-32 md:w-40"
          />
        </div>

        <div className="flex flex-row gap-4 md:gap-6">
          <a
            href={`https://wa.me/447447800467`}
            className="px-4 py-1 md:py-2 rounded-lg bg-amber-300 font-semibold text-white hover:scale-95 hover:text-blue-800 transition-transform cursor-pointer"
          >
            Login
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="px-4 py-1 md:py-2 rounded-lg bg-amber-300 font-semibold text-white hover:scale-95 hover:text-blue-800 transition-transform cursor-pointer"
          >
            Signup
          </a>
        </div>
      </div>
    </header>
  );
};
export default Header;
