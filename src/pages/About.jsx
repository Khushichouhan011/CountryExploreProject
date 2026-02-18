import React from 'react'
import countryFacts from "../api/countryData.json";
const About = () => {
  return (
    <section className='section-about container'>
        <h2 className='container-title'>
            Here are the Interesting Facts <br/>
            we're proud of
        </h2>
<div className='gradient-cards'>
    {countryFacts.map((country)=>{
            const {id,countryName ,capital , population , area,region,subRegion} = country;
             return(
            <div className='card' key={id}>
            <div className='container-card bg-blue-box'>
            <p className='card-title'>{countryName}</p>
             <p><span className='card-description'>capital  : </span>{capital}</p>
            <p><span className='card-description'>population: </span>{population}</p>
            <p><span className='card-description'>area : </span>{area}</p>
            <p><span className='card-description'>region : </span>{region}</p>
            <p><span className='card-description'>subRegion : </span>{subRegion}</p>
            <p><span className='card-description'></span>{country.currency.name} :{country.currency.code}:{country.currency.symbol}</p>
            <p><span className='card-description'>Languages : </span>{country.languages}</p>
            <p><span className='card-description'>TimeZones  : </span>{country.timeZones}</p>
            <p><span className='card-description'>CallingCode : </span>{country.callingCode}</p>
            <p><span className='card-description'>Flag : </span>{country.flag}</p>
            <p><span className='card-description'>IndependenceYear : </span>{country.independenceYear}</p>
            <p><span className='card-description'>InterestingYear : </span>{country.interestingFact}</p>
    
        </div>
    </div>
            )

        })
    }
  
</div>
    </section>
  )
}

export default About
