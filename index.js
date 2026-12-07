// const express = require("express");
// const dotenv = require("dotenv").config();
// const bodyParser = require("body-parser");
// const mongodb = require("./database/mongoDB");
// const cors = require("cors");
// const serverLogger = require("./utils/logger/serverLogger");
// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.set("view engine", "ejs");

// const usersRoutes = require("./routes/usersRoute");
// const rolesRoutes = require("./routes/rolesRoute");
// const permissionsRoutes = require("./routes/permisssionsRoute");
// app.use(express.static("public"));

// app.use(cors());
// // import routes

// app.use("/users", usersRoutes);
// app.use("/roles", rolesRoutes);
// app.use("/permissions", permissionsRoutes);
// app.use((req, res) => {
//   res.status(404).json({ message: "Page Not Found" });
// });

// const PORT = process.env.PORT;
// app.listen(PORT, (err) => {
//   if (!err) {
//     serverLogger.appLogger.debug(`Server is running on port ${PORT}`);
//     console.log(`Server is running on port ${PORT}`);
//   }
// });

const express = require("express");
require("dotenv").config();
const connectToMongoDB = require("./database/mongoDB");
const cors = require("cors");
const serverLogger = require("./utils/logger/serverLogger");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usersRoutes = require("./routes/usersRoute");
const rolesRoutes = require("./routes/rolesRoute");
const permissionsRoutes = require("./routes/permisssionsRoute");
const orderRoutes = require("./routes/orderRoute");

const cluster = require('cluster');
const os = require('os');
const http = require('http');

const numCPUs = os.cpus().length;

// app.use(express.static("./frontend/public"));

app.use(cors());

app.use("/users", usersRoutes);
app.use("/roles", rolesRoutes);
app.use("/permissions", permissionsRoutes);
app.use("/order", orderRoutes);

const PORT = process.env.PORT;

async function startServer() {
  try {
    await connectToMongoDB();

    const server = app.listen(PORT, () => {
      serverLogger.appLogger.debug(`Server is running on port ${PORT}`);
      console.log(`Server is running on port ${PORT}`);
    });

    server.on("error", (error) => {
      console.error(`Server failed to start: ${error.message}`);
      process.exitCode = 1;
    });
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}



// if (cluster.isPrimary) {
//   console.log(`Primary ${process.pid} is running`);

//   // Fork one worker per CPU core
//   for (let i = 0; i < numCPUs; i++) {
//     cluster.fork();
//   }

//   cluster.on('exit', (worker, code, signal) => {
//     console.log(`Worker ${worker.process.pid} died. Restarting...`);
//     cluster.fork(); // restart crashed worker
//   });

// }
// else {
startServer();
  // console.log(`Worker ${process.pid} started`);

// }


