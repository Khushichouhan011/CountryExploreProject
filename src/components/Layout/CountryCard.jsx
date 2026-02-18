import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

export const CountryCard = ({country}) => {
    const {flags ,name , population , region ,capital } =country;
  return (
  <li className='country-card card'>
    <div className='container-card bg-white-box'>
        <img src={flags.svg}/>
        <div className='countryInfo'>
            <p className='card-title'> <span>Name : </span>
                {name.common.length >10 ?name.common.slice(0,10)+ "...":name.common}
            </p>
              <p className='card-title'> <span>Population : </span>
                {population.toLocaleString()}
            </p>
              <p className='card-title'> <span>Region : </span>
                {region}
            </p>
              <p className='card-title'> <span>Capital :</span>
                {capital[0]}
            </p>
            <NavLink to={`/country/${name.common}`}><h2 className="btns">Read More  <FaArrowRight className='icons' /></h2> </NavLink>
        </div>
        </div>
        </li>
      ) 
}


