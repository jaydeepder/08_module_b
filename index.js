const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const cors = require('cors')


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/pre1");

const db = mongoose.connection;

db.once("open", (err) => {
    if (err) {
        console.log("MongoDb Connection Error : ", err);
    } else {
        console.log("MongoDb Connection Successfully !");
    }
});

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        requier: true,
    },
    email: {
        type: String,
        require: true,
    },
});

const user = mongoose.model("user", userSchema);

app.get("/", (req, res) => {
    res.send("Backend Running...");
});

app.get("/users", async (req, res) => {
    try {
        const allUsers = await user.find();

        res.status(200).json({ data: allUsers });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error" });
    }
});

app.post("/adduser", async (req, res) => {
    try {
        console.log(req.body);



        const newuser = await user.create(req.body);

        res.status(200).json({ data: newuser });
    } catch (error) {
        console.log(error);
        res.status(500).send("internal Server Error !!")
    }
});


app.get("/edit/:id", async (req, res) => {
    try {


        const id = req.params.id;

        const userData = await user.findById(id)

        res.status(200).json({ data: userData })

    } catch (error) {
        console.log(error);
        res.status(500).send("internal Server Error !!")
    }
})



app.put("/edit/:id", async (req, res) => {
    try {

        const id = req.params.id

        console.log(id);


        const edituser = await user.findByIdAndUpdate(id, req.body)


        const upadetedData = await user.findById(id)

        res.status(200).json({ data: upadetedData })

    } catch (error) {
        console.log(error);
        res.status(500).send("internal Server Error !!")
    }
})

app.delete("/delete/:id", async (req, res) => {
    const id = req.params.id;

    const deleteuser = await user.findByIdAndDelete(id)

    res.status(200).json({ data: deleteuser })
    res.status(500).send("internal Server Error !!")
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
