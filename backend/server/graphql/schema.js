const { buildSchema } = require("graphql");

const schema = buildSchema(`
  type Lead {
    id: ID
    name: String
    email: String
    phone: String
    status: String
  }

  type Query {
    hello: String
    leads: [Lead]
    leadCount: Int
  }
`);

module.exports = schema;