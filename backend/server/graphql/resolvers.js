const Lead = require("../../models/Lead");

const root = {
  hello: () => "GraphQL working 🚀",

  leads: async () => {
    try {
      console.log("LEADS RESOLVER CALLED 🚀");

      const leads = await Lead.find();
      return leads;
    } catch (err) {
      console.log("GraphQL Error:", err.message);
      return [];
    }
  },

  leadCount: async () => {
    return await Lead.countDocuments();
  },
};

module.exports = root;