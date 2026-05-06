import axios from "axios";

const apiBaseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api";
const leadsBaseURL = apiBaseURL.endsWith("/leads")
  ? apiBaseURL
  : `${apiBaseURL.replace(/\/$/, "")}/leads`;

export const api = axios.create({

  baseURL: leadsBaseURL,
});
