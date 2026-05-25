import { create } from "domain";
import type { createUserPayload } from "../../services/user.js";
import UserServices from "../../services/user.js";

const Query = {
    getUserToken:async(_: any, payload:{email:string, password:string}) =>{
        const token = await UserServices.getUserToken({
            email:payload.email,
            password:payload.password,
        });
        return token;
    }
};

const Mutation = {
    createUser:async(_: any,payload: createUserPayload)=>{
        const res = await UserServices.createUser(payload);
        return res.id;
    }
};

export const resolvers ={Query,Mutation};