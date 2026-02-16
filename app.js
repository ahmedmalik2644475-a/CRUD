const express = require("express");
const app = express();

const usermodel = require("./usermodel.js");

app.get("/", (req, res) => {
  res.send("its working");
});
app.get("/create", async (req, res) => {
  let created = await usermodel.create({
    name: "Ahmed",
    username: "ahmedmalik",
    email: "ahmed@gmail.com",
    age: "20",
  });

  res.send(created);
});

app.get("/update", async (req, res) => {
  let updated = await usermodel.findOneAndUpdate({name:"Ahmed"},{name:"Nigatron2"},{new:true});
  console.log(updated);
  res.send(updated);
});

app.get("/read",async (req,res) =>{
let readed = await usermodel.find()
res.send(readed);
} );

app.get("/delete", async (req,res)=>{
    let deleted = await usermodel.findOneAndDelete()
    res.send(deleted);
})

app.listen(5000, () => {
  console.log("its running....");
})

