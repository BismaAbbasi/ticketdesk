import axiosClient from "./client";

export async function getUsers() {
  const response = await axiosClient.get("/users");
  return response.data.map((user) => {
    const safeUser = { ...user };
    delete safeUser.password;
    return safeUser;
  });
}