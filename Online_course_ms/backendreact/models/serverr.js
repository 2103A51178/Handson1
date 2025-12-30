const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors")

const app=express();
const port=2000;

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/coursesDB")
.then(()=>console.log("MONGODB CONNECTED SUCCESFULLY"))
.catch(err=>console.log("err"))


const Course = mongoose.model('Course',{
    courseCode : String,
    courseName : String,
    category : String,
    duration : Number
/*5.1 REST API Endpoints (CRUD)
Operation	Method	Endpoint
Create Course	POST	/api/courses
Get All Courses	GET	/api/courses
Get Course By ID	GET	/api/courses/:id
Update Course	PUT	/api/courses/:id
Delete Course	DELETE	/api/courses/:id*/
})

app.get("api/courses", async(req,res)=>
{
    const courses= await Course.find();
    res.json(courses);
})


app.post("api/courses", async(req,res)=>
{
    const cou=new Course(req.body)
    await cou.save()
    res.status(201).json(cou);
})


app.get("api/courses/:id", async(req,res)=>
{
    const courses= await Course.findById(req.params.id);
    res.json(courses);
})

app.put("api/courses/:id", async(req,res)=>
{
    const courses= await Course.findByIdAndUpdate(req.params.id,req.params.body, {new:true});
    res.json(courses);
})


app.delete("api/courses/:id", async(req,res)=>
{
    const courses= await Course.findByIdAndDelete(req.params.id);
    res.json(courses);
})


app.listen(port,()=>{
    console.log(`My port is ${port}`);
});