import {ApolloServer} from '@apollo/server'
import {startStandaloneServer} from '@apollo/server/standalone'
import db from './_db.js'
import {typeDefs} from './schema.js'
//server setup

const resolvers={
    Query:{
        games(){
            return db.games
        },
        reviews(){
            return db.reviews
        },
        author (){
            return db.authors
        }

    }

}

/*
games{
title
}
*/


const server=new ApolloServer({
//typedefs (definitions of type of data)
//resolvers 

typeDefs,
resolvers

})

const {url}= await startStandaloneServer(server,
    {
    listen:{port:4000}
    }
)

console.log('server ready at port',4000)