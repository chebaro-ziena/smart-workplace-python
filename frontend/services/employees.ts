import api from "./api";

export const getEmployees = async () => {
  const response = await api.get("/employees");
  return response.data;
};

export const deleteEmployee = async (userId: number) => {
  const response = await api.delete(`/employees/${userId}`);
  return response.data;
};
