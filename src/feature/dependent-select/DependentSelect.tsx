import { useState } from "react";
import styles from "./DependentSelect.module.css";

const CITIES_BY_COUNTRY: Record<string, string[]> = {
  Россия: ["Москва", "Санкт-Петербург", "Казань"],
  Беларусь: ["Минск", "Гродно", "Брест"],
  Казахстан: ["Алматы", "Астана"],
};

const COUNTRIES = Object.keys(CITIES_BY_COUNTRY);

export default function DependentSelect() {
  const [selectedCountry, setSelectedCountry] = useState<string>(COUNTRIES[0]);
  const [selectedCity, setSelectedCity] = useState<string>(
    CITIES_BY_COUNTRY[COUNTRIES[0]][0],
  );
  const [name, setName] = useState<string>("");
  const [isAgreed, setIsAgreed] = useState<boolean>(false);

  const avaliableCities = CITIES_BY_COUNTRY[selectedCountry];

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = e.target.value;
    setSelectedCountry(newCountry);
    setSelectedCity(CITIES_BY_COUNTRY[newCountry][0]);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Имя: ${name}, Страна: ${selectedCountry}, Город: ${selectedCity}`);
  };

  const isFormValid = name.trim() !== "" && isAgreed;

  return (
    <form className={styles.formStyle} onSubmit={handleSubmit}>
      <h3>Dependent Select Form</h3>
      <select
        onChange={handleCountryChange}
        value={selectedCountry}
        name="country"
        id="country"
      >
        {COUNTRIES.map((item: string) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        onChange={(e) => {
          setSelectedCity(e.target.value);
        }}
        value={selectedCity}
        name="city"
        id="city"
      >
        {avaliableCities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Your name?"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <div>
        <p>Согласен с правилами</p>
        <input
          type="checkbox"
          checked={isAgreed}
          onChange={(e) => setIsAgreed(e.target.checked)}
          name="rules"
          id="rules"
        />
      </div>
      <button disabled={!isFormValid} type="submit">
        Apply
      </button>
    </form>
  );
}
