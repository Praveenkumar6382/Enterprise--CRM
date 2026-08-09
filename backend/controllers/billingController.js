const crypto = require("crypto");
const razorpay = require("../utils/razorpay");
const Subscription = require("../models/Subscription");

exports.createOrder = async(req,res)=>{
try{

 const options = {
   amount:99900,
   currency:"INR",
   receipt:"receipt_order"
 };

 const order =
 await razorpay.orders.create(options);

 res.status(200).json(order);

}catch(err){
 res.status(500).json({
  message:err.message
 });
}
};
exports.verifyPayment = async(req,res)=>{
try{

const {
 razorpay_order_id,
 razorpay_payment_id,
 razorpay_signature
} = req.body;

const body =
 razorpay_order_id +
 "|" +
 razorpay_payment_id;

const expected =
 crypto
 .createHmac(
  "sha256",
  process.env.RAZORPAY_SECRET
 )
 .update(body)
 .digest("hex");

if(expected !== razorpay_signature){

 return res.status(400).json({
   success:false,
   message:"Invalid Signature"
 });
}

await Subscription.create({

 tenantId:req.user.tenantId,

 plan:"PRO",

 billingCycle:"MONTHLY",

 status:"ACTIVE",

 paymentProvider:"RAZORPAY",

 paymentId:razorpay_payment_id,

 startDate:new Date(),

 endDate:new Date(
   Date.now() +
   30*24*60*60*1000
 )
});

res.json({
 success:true,
 message:"Subscription Activated"
});

}catch(err){

 res.status(500).json({
   message:err.message
 });

}
};
exports.currentSubscription =
async(req,res)=>{

const sub =
await Subscription.findOne({
 tenantId:req.user.tenantId
});

res.json(sub);
};
