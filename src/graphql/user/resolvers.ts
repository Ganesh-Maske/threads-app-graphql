import { create } from "domain";
import type { createUserPayload } from "../../services/user.js";
import UserServices from "../../services/user.js";
import jwt from "jsonwebtoken";

const Query = {
    getUserToken:async(_: any, payload:{email:string, password:string}) =>{
        const token = await UserServices.getUserToken({
            email:payload.email,
            password:payload.password,
        });
        return token;
    },
  getCurrentLoggedInUser: async (
  _: any,
  parameters: any,
  context: any
) => {
 if(context && context.user){
    const id = context.user.id
    const user = await UserServices.getUserById(id);
    return user;
 }
}
};

const Mutation = {
    createUser:async(_: any,payload: createUserPayload)=>{
        const res = await UserServices.createUser(payload);
        return res.id;
    }
};

export const resolvers ={Query,Mutation};