import { apiClient } from "../../shared/lib/axios";

export const fetchWorkoutPlans = async () => {
  const { data } = await apiClient.get("/workout-plans");
  return data.data;
};

export const addWorkoutPlan = async (plan) => {
  const response = await apiClient.post("/workout-plans", plan);
  return response.data;
};

export const deleteWorkoutPlan = async (id) => {
  await apiClient.delete(`/workout-plans/${id}`);
  return id; 
};
