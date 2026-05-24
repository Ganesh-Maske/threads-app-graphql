import express from 'express'
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';

async function init() {
    const app = express()
    const PORT = Number(process.env.PORT) || 8000

app.use(express.json());

//Create Graphql Server
const server = new ApolloServer({
  typeDefs:`
        type Query{
            hello:String
            say(name:String): String
        }
    `,
    //Schema
  resolvers: {
     Query:{
        hello:() =>`Hey there ,I Am graphql Server`,
        say: (_ ,{name }: {name:String}) => `Hey ${name},How are you?`,
     },
  },
});

await server.start();

app.get ("/",(req,res)=>{
    res.json({message:"Server is up and running"});
})

app.use("/graphql", expressMiddleware (server));

app.listen(PORT,()=> console.log(`Server Started at PORT:${PORT}`));

}
init();