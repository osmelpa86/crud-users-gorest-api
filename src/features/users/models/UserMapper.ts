import type { UserRequest } from "./UserRequest.ts";
import type { UserResponse } from "./UserResponse.ts";

export const userResponseToRequestMapper = (
  response: UserResponse,
): UserRequest => {
  return {
    name: response.name,
    email: response.email,
    gender: response.gender,
    status: response.status,
  };
};
