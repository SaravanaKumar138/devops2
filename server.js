const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose
  .connect("mongodb+srv://DevtinderProject:Dev%401234@firstnode.ufnnpwj.mongodb.net/items?retryWrites=true&w=majority", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.log(err));

const itemRoutes = require("./routes/itemroutes");
app.use("/api/items", itemRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
