import { apiClient } from "../../shared/lib/axios";

export const fetchAvailabilities = async () => {
  const { data } = await apiClient.get("/availability");
   console.log(data.data,"test")
  return data.data;
};

export const addAvailability = async (plan) => {
  const response = await apiClient.post("/availability", plan);
  return response.data;
};

export const deleteAvailability = async (id) => {
  await apiClient.delete(`/availability/${id}`);
};
