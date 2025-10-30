import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    // setVisited(true) hard coded
    // code for toggle state
    // if (visited === true) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    setVisited(!visited);
    handleVisitedCountries(country);
    handleVisitedFlag(country.flags.png);
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <h3>Name:{country.name.common} </h3>
      <img src={country.flags?.png} alt="" />
      <p>Independent: {country.independent ? "Free" : "Not Free"} </p>
      <p>Population: {country.population}</p>
      <button
        className={visited ? "btn-visited" : "btn-not-visited"}
        onClick={handleVisited}
      >
        {visited ? "Visited" : "Not Visited"}
      </button>
      {/* <button onClick={() => handleVisitedFlag(country.flags?.png)}>
        Add Flags
      </button> */}
    </div>
  );
};

export default Country;
