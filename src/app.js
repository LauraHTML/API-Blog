import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req,res) => {
    alert("Blog top")
    console.log("Blog top")
})

export default app;