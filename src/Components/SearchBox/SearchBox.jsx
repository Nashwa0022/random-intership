import React from "react";
import { FaSearch } from "react-icons/fa"; 

const SearchBox = () => {
  return (
    <div className="d-flex " dir="rtl">
      <div className="input-group" style={{ maxWidth: "250px", border: "1px solid #6b3f35", borderRadius: "10px", backgroundColor: "#faebe0" }}>
                <button className="btn border-0" style={{ color: "#6b3f35" }}>
          <FaSearch />
        </button>
        <input
          type="text"
          className="form-control border-0 bg-transparent"
          placeholder="البحث في الموقع"
          style={{ textAlign: "right", color: "#6b3f35",fontSize:"15px" }}
        />

      </div>
    </div>
  );
};

export default SearchBox;
