const express = require("express");
const app = express();
const db = require("./config/configApi");

const userRoutes = require("./routes/userRouter");
const instaRoutes = require("./routes/instaRouter");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/singleuser", userRoutes);
app.use("/instagram", instaRoutes);

app.get("/", (req, res) => {
  res.send("api is working");
});
app.listen(8081, () => console.log("server is runing on port number 8081"));
