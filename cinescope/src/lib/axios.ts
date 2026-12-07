import axios from "axios";

const apiKey = import.meta.env.VITE_OMDB_API_KEY;
const baseURL = import.meta.env.VITE_OMDB_BASE_URL;

if (!apiKey) {
  throw new Error("Missing VITE_OMDB_API_KEY environment variable.");
}

export const omdbApi = axios.create({
  baseURL,
  timeout: 10000,
  params: {
    apikey: apiKey,
  },
  headers: {
    Accept: "application/json",
  },
});
