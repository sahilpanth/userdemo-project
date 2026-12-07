const mongoose = require("mongoose");
async function connectToMongoDB() {
  const uri = process.env.MONGODB_URL;

  // const uri = "mongodb://juniperjammer_db_user:iamlocalhost1992@ac-as10zkl-shard-00-00.cmtzb2y.mongodb.net:27017,ac-as10zkl-shard-00-01.cmtzb2y.mongodb.net:27017,ac-as10zkl-shard-00-02.cmtzb2y.mongodb.net:27017/?ssl=true&replicaSet=atlas-i1f4s2-shard-0&authSource=admin"
  if (!uri) {
    throw new Error("MONGODB_URL is not set. Add your MongoDB Atlas connection string to .env.");
  }

  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (error) {
    // Do not log the URI: it contains the database username and password.
    throw new Error(`MongoDB connection failed: ${error.message}`, { cause: error });
  }
}

module.exports = connectToMongoDB;

