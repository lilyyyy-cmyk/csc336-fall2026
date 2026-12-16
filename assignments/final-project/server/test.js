import "dotenv/config";

const key = process.env.RESTCOUNTRIES_KEY;

const response = await fetch(
  'https://api.restcountries.com/countries/v5?q=Bahamas',
  { headers: { 'Authorization': `Bearer ${key}` } }
);
const data = await response.json();
console.log(data.data.objects); //test for running api with key