import { ApolloServer } from '@apollo/server';
import {User} from './user/index.js'
async function createApolloGraphqlServer() {
    const server = new ApolloServer({
      typeDefs:`
            type Query{
              hello: String
            }
            type Mutation{
            ${User.mutations}
            }
     `,   //Schema
      resolvers: {
        Query:{
            ...User.resolvers.queries,
            ...User.resolvers.mutations,
        },
        Mutation:{},
      }
        
});
    await server.start();
    return server;
}
export default createApolloGraphqlServer