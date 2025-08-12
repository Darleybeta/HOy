import React, { useState, useEffect } from "react";
import { convert, getHistory } from "./Valor/Utilidad"
import CurrencyChart from "./Grafico";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");

  const fetchData = () => {
    convert(from, to, amount).then(setResult);
    getHistory(from, to, startDate, endDate).then(setHistory);
  };

  useEffect(() => {
    fetchData();
  }, [amount, from, to, startDate, endDate]);

  return (
    <div className="converter-container">
      <h2>Convertidor de Divisas</h2>

      <input
        type="number"
        min="0"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={from} onChange={(e) => setFrom(e.target.value)}>
       <option>EUR</option>
    <option>BGN</option>
   <option> BRL</option>
    <option>CAD</option>
    <option>CHF</option>
    <option>CNY</option>
    <option>CZK</option>
    <option>DKK</option>
    <option>GBP</option>
    <option>HKD</option>
    <option>HUF</option>
    <option>IDR</option>
    <option>ILS</option>
    <option>INR</option>
    <option>ISK</option>
    <option>JPY</option>
    <option>KRW</option>
    <option>MXN</option>
    <option>MYR</option>
    <option>NOK</option>
    <option>NZD</option>
    <option>PHP</option>
    <option>PLN</option>
    <option>RON</option>
    <option>SEK</option>
    <option>SGD</option>
    <option>THB</option>
    <option>TRY</option>
    <option>USD</option>
    <option>ZAR</option>
      </select>
      <span> a </span>
      <select value={to} onChange={(e) => setTo(e.target.value)}>
    <option>EUR</option>
    <option>BGN</option>
    <option> BRL</option>
    <option>CAD</option>
    <option>CHF</option>
    <option>CNY</option>
    <option>CZK</option>
    <option>DKK</option>
    <option>GBP</option>
    <option>HKD</option>
    <option>HUF</option>
    <option>IDR</option>
    <option>ILS</option>
    <option>INR</option>
    <option>ISK</option>
    <option>JPY</option>
    <option>KRW</option>
    <option>MXN</option>
    <option>MYR</option>
    <option>NOK</option>
    <option>NZD</option>
    <option>PHP</option>
    <option>PLN</option>
    <option>RON</option>
    <option>SEK</option>
    <option>SGD</option>
    <option>THB</option>
    <option>TRY</option>
    <option>USD</option>
    <option>ZAR</option>
      </select>

      <h3>Resultado: {result ? `${result} ${to}` : "Cargando..."}</h3>

      <div className="date-filters">
        <label>
          Desde:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>
        <label>
          Hasta:
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>

      <CurrencyChart history={history} from={from} to={to} />
    </div>
  );
};

export default CurrencyConverter;
