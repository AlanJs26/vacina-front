import axios from "axios";

const API_URL = "http://localhost:5139/api";

const apiClient = axios.create({
  baseURL: API_URL,
});

export const fetcher = (url: string) =>
  apiClient.get(url).then((res) => res.data);

export const createPerson = (data: { name: string; cpf: string }) =>
  apiClient.post("/pessoas", data);

export const deletePerson = (id: number) => apiClient.delete(`/pessoas/${id}`);

export const createVaccine = (data: { name: string; manufacturer: string }) =>
  apiClient.post("/vacinas", data);

export const deleteVaccine = (id: number) => apiClient.delete(`/vacinas/${id}`);

export const createVaccineCard = (data: { name: string }) =>
  apiClient.post("/cartoes", data);

export const deleteVaccineCard = (id: number) =>
  apiClient.delete(`/cartoes/${id}`);

export const createVaccineRecord = (data: {
  personId: number;
  vaccineId: number;
  vaccineCardId: number;
  dose: number;
  applicationDate: string;
}) => apiClient.post("/vacinacao", data);

export const deleteVaccineRecord = (id: number) =>
  apiClient.delete(`/vacinacao/${id}`);

