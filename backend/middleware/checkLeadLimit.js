const Lead =
require("../models/Lead");

const Subscription =
require("../models/Subscription");

const plans =
require("../config/plans");

module.exports =
async(req,res,next)=>{

const sub =
await Subscription.findOne({
 tenantId:req.user.tenantId
});

if(!sub){
 return next();
}

const count =
await Lead.countDocuments({
 tenantId:req.user.tenantId
});

const limit =
plans[sub.plan].leads;

if(count >= limit){

 return res.status(403).json({
   message:"Lead Limit Reached"
 });
}

next();
};