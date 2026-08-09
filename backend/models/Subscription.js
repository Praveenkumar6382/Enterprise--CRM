const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
{
  tenantId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Tenant",
    required:true
  },

  plan:{
    type:String,
    enum:["FREE","PRO","ENTERPRISE"],
    default:"FREE"
  },

  billingCycle:{
    type:String,
    enum:["MONTHLY","YEARLY"],
    default:"MONTHLY"
  },

  status:{
    type:String,
    enum:["ACTIVE","EXPIRED","CANCELLED"],
    default:"ACTIVE"
  },

  paymentProvider:{
    type:String,
    enum:["RAZORPAY"]
  },

  paymentId:String,

  startDate:Date,
  endDate:Date
},
{timestamps:true}
);

module.exports =
mongoose.model(
"Subscription",
subscriptionSchema
);