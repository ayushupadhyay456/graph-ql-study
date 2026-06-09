export const typeDefs =` #graphql

type Game {
    id:ID!, 
    title:String!
    platform:[String!]!
    review :[Review!]
}
    type Review{
    id:ID!
    rating:Int!
    content:String!
    game: Game!
    author: Author!
}
    type Author{
    id:ID!,
    name:String!,
    verified:Boolean!
    review: [Review!]
}
    type Query{
    reviews:[Review]
    review(id:ID!): Review
    game(id:ID!): Game
    author(id:ID!): Author
    games:[Game]
    authors:[Author]
}
`