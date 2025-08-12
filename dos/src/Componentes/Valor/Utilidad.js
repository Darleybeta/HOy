const URL ="https://api.frankfurter.dev/v1";
export function convert(from, to, amount) {
  return fetch(`${URL}/latest?base=${from}&symbols=${to}`)
    .then((resp) => resp.json())
    .then((data) => {
      const convertedAmount = (amount * data.rates[to]).toFixed(2);
      return convertedAmount;
    });
}
export function getHistory(from, to, startDate, endDate) {
  return fetch(`${URL}/${startDate}..${endDate}?from=${from}&to=${to}`)
    .then((resp) => resp.json())
    .then((data) => {
      return Object.entries(data.rates).map(([date, rate]) => ({
        date,
        value: rate[to]
      }));
    });
}
