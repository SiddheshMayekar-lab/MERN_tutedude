import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Ignore results from requests that are no longer needed.
    let active = true;
    async function getData() {
      setLoading(true);
      setError(null);
      setData(null);
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Request failed");
        const result = await response.json();
        if (active) setData(result);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    getData();
    return () => {
      active = false;
    };
  }, [url]); // Run again if the URL changes.

  return { data, loading, error };
}
export default useFetch;
