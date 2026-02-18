import React, { useEffect, useState } from 'react';
import { getCountriesData } from '../api/postApi';
import { Loader } from '../components/Ui/Loader';
import { CountryCard } from '../components/Layout/CountryCard';
import SearchFilter from '../components/Ui/SearchFilter';
const Country = () => {

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search ,setSearch] = useState();
  const [filter ,setFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      const res = await getCountriesData();
      setCountries(res.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;
  const searchCountry =(country)=>{
    if(search){
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
};

const filterRegion =(country)=>{
  if(filter==="all") return country;;
  return country.region === filter;

}

  const filterCountries =countries.filter((country)=>searchCountry(country) &&  filterRegion(country));

  return (
    <section className='country-section container'>
      <SearchFilter search={search} setSearch ={setSearch}  filter={filter} setFilter={setFilter} countries={countries} setCountries={setCountries}/>
      <ul className='grid grid-four-cols'>
        {filterCountries.map((curCountry) => (
          <CountryCard country={curCountry} key={curCountry.id} />
        ))}
      </ul>
    </section>
  );
};

export default Country;
