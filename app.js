const express = require("express");
const app = express();

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}));
const path = require ("path")

app.use(express.static(path.join(__dirname,'public')))

const usermodel = require("./usermodel.js");
const { create } = require("domain");


  app.get('/', async (req, res) => {
    const users =await usermodel.find();
      res.render("Users",{users}); // This looks for 'views/index.ejs'
  });;
app.get("/create",(req,res)=>{
res.render("create")
})
app.get("/delete",(req,res)=>{
res.render("create")
})

app.post("/create", async (req,res)=>{
  const user = await usermodel.create(req.body) 
  res.redirect("/")
  console.log(`${user.name}${user.email} "The User Created"`)
})
app.delete('/users/:user._id ', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect('/users');
});

app.get("/update", async (req, res) => {
  let updated = await usermodel.findOneAndUpdate({name:"admin"},{name:"admin2"},{new:true});
  console.log(updated);
  res.send(updated);
});

app.get("/read",async (req,res) =>{
let readed = await usermodel.find()
res.send(readed);
} );

app.post("/delete/:id", async (req,res)=>{
await usermodel.findByIdAndDelete(req.params.id)
res.redirect("/");
})
app.get('/edit/:id', async (req, res) => {
  try {
    const user = await usermodel.findById(req.params.id);
    res.render('edit', { user });
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
});
app.post('/edit/:id', async (req, res) => {
  try {
    await usermodel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.redirect('/');
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
});
app.listen(5000, () => {
  console.log("its running....");
})

