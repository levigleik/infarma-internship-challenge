import axios, { type AxiosInstance } from "axios";

export const apiService: AxiosInstance = axios.create({
	baseURL: "/",
});
