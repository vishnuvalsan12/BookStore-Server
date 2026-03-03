const mongoose = require("mongoose")

const connectionString = process.env.CONNECTIONSTRING

mongoose.connect(connectionString).then(res =>{
    console.log(`mongodb connected successfully!!!`);
}).catch(err =>{
    console.log(`mongodb connection failed due to :  ${err}`);
})