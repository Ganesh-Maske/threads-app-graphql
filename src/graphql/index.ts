import { ApolloServer } from '@apollo/server';
import {User} from './user/index.js'
async function createApolloGraphqlServer() {
    const server = new ApolloServer({
      typeDefs:`
            ${User.typeDefs}
            type Query{
                ${User.queries}
                getContext: String
            }
            type Mutation{
            ${User.mutations}
            }
     `,   //Schema
     resolvers: {
      Query: {
        ...User.resolvers.Query,
        getContext: (_: any, parameter:any, context)=>{
            console.log("context", context);
            return "okey";
        }
      },

      Mutation: {
        ...User.resolvers.Mutation,
      },
    },
        
});
    await server.start();
    return server;
}
export default createApolloGraphqlServer