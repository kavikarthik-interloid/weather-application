
import { IoSearchSharp } from "react-icons/io5";
import { BsSearch } from "react-icons/bs";

const Header = ({ setSearch, handleSubmit }) => {
  //   console.log(data, "scsd");
  const handleChange = (e) => {
    // console.log(e.target.value)
    setSearch(e.target.value);
  };
  return (
    <>
      <div className="w-full p-2 lg:py-3 xl:py-4 flex justify-center gap-2 bg-transparent shadow-sm transition-all duration-300 hover:shadow-md md:h-[60px]  lg:h-[70px] xl:h-[80px]">
        <form className="flex justify-center w-full max-w-7xl sm:w-3/4 relative z-0 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01]">
         <IoSearchSharp className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl z-1 text-gray-700" />
          <input
            type="search"
            onChange={handleChange}
            placeholder= "Search for a city..."
            className=" p-2 pl-12 w-full rounded-tl-[16px] rounded-bl-[16px] rounded-tr-[0px] rounded-br-[0px] focus:outline-none shadow-md sm:text-lg bg-white/20 backdrop-blur-sm border border-white/40 "
          />
          
          <button
            className="flex items-center gap-2 cursor-pointer bg-[#DCEBFA] w-fit px-4 rounded-tl-[0px] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[0px] shadow-md sm:text-lg backdrop-blur-sm border border-white/20"
            onClick={handleSubmit}
          ><BsSearch/>
            {" "}
            Search{" "}
          </button>
        </form>
      </div>
    </>
  );
};

export default Header;
