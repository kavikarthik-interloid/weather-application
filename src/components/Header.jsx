const Header = ({ setSearch, handleSubmit}) => {
//   console.log(data, "scsd");
  const handleChange = (e) =>{
    // console.log(e.target.value)
    setSearch((
      e.target.value
    ))};
  ;

  return (
    <div>
      <div>
        <form>
          <input type="text" onChange={handleChange} className="border" />
          <button className="" onClick={handleSubmit}> Search </button>
        </form>
      </div>
    </div>
  );
};

export default Header;
