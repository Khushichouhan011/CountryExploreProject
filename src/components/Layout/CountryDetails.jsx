import { useEffect, useState, useTransition } from "react";
import { useParams, NavLink } from "react-router-dom";
import { getCountriesIndData } from "../../api/postApi";
import { Loader } from "../Ui/Loader";

const CountryDetails = () => {
  const params = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getCountriesIndData(params.id);

      if (res.status === 200) {
        startTransition(() => {
          setCountry(res.data[0]);
        });
      }
    };

    fetchData();
  }, [params.id]);

  if (isPending || !country) return <Loader />;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          <img
            src={country?.flags?.svg}
            alt={country?.flags?.alt}
            className="flag"
          />

          <div className="country-content">
            <p className="card-title">
              {country?.name?.official}
            </p>

            <div className="infoContainer">
              <p>
                <span>Native Names: </span>
                {country?.name?.nativeName &&
                  Object.keys(country.name.nativeName)
                    .map(
                      (key) => country.name.nativeName[key].common
                    )
                    .join(", ")}
              </p>

              <p>
                <span>Population: </span>
                {country?.population?.toLocaleString()}
              </p>

              <p>
                <span>Region: </span>
                {country?.region}
              </p>

              <p>
                <span>Sub Region: </span>
                {country?.subregion}
              </p>

              <p>
                <span>Capital: </span>
                {country?.capital?.[0]}
              </p>
            </div>
          </div>
        </div>

        <div className="country-card-backBtn">
          <NavLink to="/country">
            <button>Go Back</button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default CountryDetails;
