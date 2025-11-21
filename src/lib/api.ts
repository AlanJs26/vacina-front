import axios from "axios";

const API_URL = "http://localhost:5139/api";

const apiClient = axios.create({
  baseURL: API_URL,
});

export const fetcher = (url: string) =>
  apiClient.get(url).then((res) => res.data);
