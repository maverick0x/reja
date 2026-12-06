const http = require("http");
const mongodb = require("mongodb");
const cli = require("nodemon/lib/cli");

let db;
const connectionString = "mongodb+srv://maverick:2NXnMr66Pwdp9bkK@cluster0.lqvsmxc.mongodb.net/";

mongodb.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true }, (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;
        const app = require("./app");
        const server = http.createServer(app);
        let PORT = 3000;
        server.listen(PORT, function () {
            console.log(`THe server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
        });
    }
});

