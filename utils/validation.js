
exports.validateRecord=(data)=>{
 if(!data.amount || isNaN(data.amount)) return "amount invalid";
 if(!["income","expense"].includes(data.type)) return "type invalid";
 return null;
}
