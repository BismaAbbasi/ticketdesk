import axiosClient from "./client";
export async function login ({email,password}){
const response=await axiosClient.get("/users",{
    params:{email,password}
})
const user=response.data[0]
if(!user){
    throw new Error("Invalid email or password")
}
const safeUser = { ...user };
delete safeUser.password;
return{user:safeUser,token:`fake-token-${user.id}`}
}