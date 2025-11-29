const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())


// this is pasted from MongoDB
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://theunknown3568_db_user:w4F7mFR9oBmAsU0Q@firstproject.kc6oihv.mongodb.net/?appName=firstProject";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();

        // create a database
        const database = client.db('petServices')
        const petServices = database.collection('services')

        // this is my code from here
        
        // Post services to database
        app.post('/services', async (req, res) => {
            const data = req.body;
            data.createdAt = new Date();
            console.log(data);

            const result = await petServices.insertOne(data);

            res.send(result)
        })

        // get from database and set at live server
        app.get('/services', async (req, res) => {
            const result = await petServices.find().toArray()
            res.send(result)
        })

        // set data on extra dynamic route
        app.get('/services/:id', async (req, res) => {
            const id = req.params
            const query = {_id: new ObjectId(id)}
            const result = await petServices.findOne(query)
            res.send(result)
        })

        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
        console.log("await client.close(); hit now.")
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('This is from my second first server')
})

app.listen(port, () => {
    console.log(`Example app listening at Port: ${port}`)
})