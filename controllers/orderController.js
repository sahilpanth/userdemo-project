// const OrderModel = require("../models/orderModel")
const { OrderModel } = require("../models/orderModel");
const { EmployeeModel } = require("../models/employeeModel")

const {fork} = require("child_process")
// const child = fork('./child')
// console.log(fork)
const {EventEmitter} = require("events");
const { DepartmentModel } = require("../models/departmentModel");
const events = new EventEmitter();


// const original = {
//   name: "Alice",
//   address: { city: "Delhi" } // Nested object
// };

// // Creating a shallow copy using the spread operator
// const shallowCopy = { ...original};

// // 1. Modifying a top-level property (Safe)
// shallowCopy.name = "Bob";

// // 2. Modifying a nested property (Mutates original!)
// shallowCopy.address.city = "Mumbai";

// console.log(original.name);         // Output: "Alice" (Unchanged)
// console.log(original.address.city); // Output: "Mumbai" (Changed!)

// rest oprerator
// const runners = ["Alice", "Bob", "Charlie", "David"];

// // Extract the first two, and collect the rest
// const [gold, silver, ...others] = runners;

// console.log(gold);   // Output: "Alice"
// console.log(silver); // Output: "Bob"
// console.log(others); // Output: ["Charlie", "David"]
// console.log(runners)

// const user = {
//   id: 101,
//   name: "Rohan",
//   role: "Admin",
//   country: "India"
// };

// // Separate 'id' and 'role' from the rest of the user details
// const { id, role, ...publicProfile } = user;

// console.log(id);            // Output: 101
// console.log(publicProfile); // Output: { name: "Rohan", country: "India" }
// console.log(user)



const getOrders = async (req, res) => {
  try {
    // const orders = await OrderModel.find();
    // const os = OrderModel.startSession();
    // (await os).startTransaction()

    // const orders = await OrderModel.aggregate([ {$match:{ total_amount : {"$gt": 10000 } } }, {$group:{ _id : {status:"$status"},avg_amount:{"$avg":"$total_amount"},total_order:{$sum:1},order_num:{$push:"$order_number"} }} ])
    
    // {$project:{total_amount:1,order_number:1}}

    //  const orders = await OrderModel.aggregate([ {$match:{ total_amount : {"$gt": 10000 } } }, {$project:{ "orderyear": {"$year":"$order_date"} } }])

    const orders = await OrderModel.findOne({order_number:"ORD3042"},{items:{$slice:2} })

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const changeOrders = async (req, res) => {
  try {
    let ob = 
  {
    product_name: 'Cloud Hosting (Semi)',
    unit_price: 4000,
    quantity: 5,
    line_total: 2100
  }

  let arr = [
   {
    product_name: 'Cloud Hosting (Quaterly)',
    unit_price: 5000,
    quantity: 8,
    line_total: 5100
  },
  {
    product_name: 'Cloud Hosting (Quaterly)',
    unit_price: 5000,
    quantity: 8,
    line_total: 5100
  } 
  ]

  // {
  //   product_name: 'Cloud Hosting (Annually)',
  //   unit_price: 1800,
  //   quantity: 1,
  //   line_total: 1800
  // }

  // const orders = await OrderModel.updateOne({order_number:"ORD3042"},{"$addToSet":{"items":ob} });   //addtoset will add unique if _id not inserted in document 

    // const orders = await OrderModel.updateOne({order_number:"ORD3042"},{$pull : {items:{product_name:"Cloud Hosting (Semi)"}} });


    // const orders = await OrderModel.updateOne({order_number:"ORD3042"},{$push : { items:{$each:arr}} });

    const orders = await OrderModel.updateOne({order_number:"ORD3042"}, {$addToSet : { items:{$each:arr}} });


console.log(orders)
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getEmployee = async (req, res) => {
  try {
    // const employees = await EmployeeModel.find({"address.zip":78444})

    // const employees = await EmployeeModel.find({$setField:{"address":{landmark:"job_title"}}})

    // const departments = DepartmentModel.find().exec()
    //  const employees = await EmployeeModel.find({job_title:"Software Engineer"}).populate("department_id","name location").populate("manager_id","first_name last_name employee_number job_title is_active")


      const employees = await EmployeeModel.aggregate([{$match:{job_title:"Software Engineer"}},
        {$group:{"_id":"$job_title",averagesalary:{$avg:'$salary'}}},
        {$project:{ first_name:1,last_name:1,email:1,phone:1,employee_number:1 }}])
    
     res.status(200).json(employees);
    

    // ----------------------------------------fork task--------------------------------
    // fork.send({task:1,message:"get child"})

    // fork.on('message',(result) => {
    //   console.log(result)
    // })

    // fork.on("exit",(code) => {
    //   console.log(code)
    // })

    // result = fibnocci(10);

  // events.on('calling', (code)=> {
  //   console.log(code)
  // })
  // events.removeAllListeners('calling')
    // res.status(200).json({result:result});
//  ---------------------------------------------------------------------------------  

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// function fibnocci(n){
//   if(n<=1) {
//     return 1
//   }
//   else {
//     return fibnocci(n-1) + fibnocci(n-2)
//   }
// }

const changeEmployee = async (req, res) => {
  try {
    // const employees = await EmployeeModel.updateOne({skills:"Nodejs"},{$pullAll :{skills:["Nodejs",'Nodejs1']}})

    // const employees = await EmployeeModel.updateOne({_id:"b6777239b21cd5c40bd9ad77"},{$set :{"address.landmark" : "Delhi"}})  // landmark not inserted because mongoose strict schema is enable this key not present in schema id disable strictness use {strict:false} in query 

    // const employees = await EmployeeModel.updateOne({_id:"b6777239b21cd5c40bd9ad77"}, [{$replaceWith:{$setField:{ field:"status",input:"$address",value:"act" } } }])  //replace with address document carefully use

    // console.log(employees)

    // res.status(200).json(employees);

    // process.on("message",(resp) => {
    //   console.log(resp)
    //   if(resp.task === 1){
    //     process.send({task:2,message: "ok child message"})
    //     res.status(200).json({result:"result2"});
    //   }
    // })
    events.emit("calling",{code:"completed"})
    
  } catch (err) {
    // res.status(500).json({ message: err.message });
  }
};

module.exports = { getOrders,changeOrders,getEmployee,changeEmployee };