import api from "../../services/axios.ts";
import type { UserRequest } from "./models/UserRequest.ts";
import type { UserResponse } from "./models/UserResponse.ts";

export const getUsers = async (): Promise<UserResponse[]> => {
  const response = await api.get("/users");
  return response.data;
};

export const getUserById = async (id: number): Promise<UserResponse> => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const createUser = async (user: UserRequest): Promise<UserResponse> => {
  const response = await api.post("/users", user);
  return response.data;
};

export const updateUser = async ({
  id,
  user,
}: {
  id: number;
  user: UserRequest;
}): Promise<UserResponse> => {
  const response = await api.put(`/users/${id}`, user);
  return response.data;
};

export const deleteuser = async (id: number): Promise<number> => {
  await api.delete(`/users/${id}`);
  return id;
};
