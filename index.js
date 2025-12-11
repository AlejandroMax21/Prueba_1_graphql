const {ApolloServer}= require('apollo-server');
const typeDefs = require('./schemas/userSchema');
const resolvers = require('./controllers/userController');
const { Graph } = require('redis');

const server = new ApolloServer({typeDefs, resolvers});

server.listen().then(({url}) => {
    console.log(`Servidor GraphQL ejecutandose en ${url}`);
});