const  mongoose  = require("mongoose");
require("dotenv").config();
// console.log(process.env.mongodb_url,"url")

mongoose.connect(process.env.mongodb_url, {
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
}).then(() => {
    console.log("Connected to MongoDB");
}
).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});