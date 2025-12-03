const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')


const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ufh2ric.mongodb.net/?appName=Cluster0`;


const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        
        await client.connect();
        const coffeesCollection = client.db('coffeeCollection').collection('coffees')

        app.get('/coffees', async(req, res) => {
            const result = await coffeesCollection.find() .toArray()
            res.send(result)
        })

        app.get('/coffees/:id', async(req, res) => {
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await coffeesCollection.findOne(query)
            res.send(result);
        })

        app.post('/coffees', async(req, res) => {
            const newCoffee = req.body
            const result = await coffeesCollection.insertOne(newCoffee)
            res.send(result)
        })

        app.put('/coffees/:id', async(req, res) => {
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const updatedCoffee = req.body

            const updatedDocs = {
                $set: updatedCoffee
            }

            const result = await coffeesCollection.updateOne(query,updatedDocs )
            res.send(result)
        })

        app.delete('/coffees/:id', async(req, res) => {
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await coffeesCollection.deleteOne(query)
            res.send(result)
        })








        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

        // await client.close();
    }
}
run().catch(console.dir);


// coffeeCollection
// gDu0J6e0QAbCiqVE

app.get('/', (req, res) => {
    res.send('this is coffee server site');
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})