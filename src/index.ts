import express from 'express'
import { expressMiddleware } from '@as-integrations/express5';
import createApolloGraphqlServer from './graphql/index.js';
import UserServices from './services/user.js';


async function init() {
    const app = express()
    const PORT = Number(process.env.PORT) || 8000

app.use(express.json());


app.get ("/",(req,res)=>{
    res.json({message:"Server is up and running"});
})


app.use("/graphql", expressMiddleware (await createApolloGraphqlServer(),{
    context: async({req})=>{
       const token = req.headers['token'] as string;
       try {
         const user = UserServices.decodeJWTTOken(token);
         return{user};
       } catch (error) {
        return{};
       }
    },
})
);

app.listen(PORT,()=> console.log(`Server Started at PORT:${PORT}`));

}
init();