import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const countriesPromise = fetch(
  "https://studies.cs.helsinki.fi/restcountries/api/all"
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h3>Nadir Vai Going...</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
