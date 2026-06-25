// CRUD operations in MongoDB using Node.js

// collection name : users
// Create insertOne and insertMany
await db.collection("users").insertOne({
    name: "person",
    age: 45
});

await db.collection("users").insertMany([
    { name: "John", age: 30 },
    { name: "Mary" }
]);

// Read find and findOne
const users = await db.collection("users").find().toArray();

const user = await db.collection("users").findOne({
    name: "person"
});

// Update updateOne and updateMany (replaceOne)
await db.collection("users").replaceOne(
    { name: "person" },
    {
        name: "person",
        age: 29,
        city: "Nairobi"
    }
);
// Delete deleteOne and deleteMany
await db.collection("users").deleteOne({
    name: "person"
});

await db.collection("users").deleteMany({
    age: { $lt: 18 }
});

// Projection
db.collection("users")
.find({}, {
    projection: {
        name: 1,
        age: 1,
        _id: 0
    }
});

// Sorting
db.collection("users")
.find()
.sort({ age: -1 });

// limiting

db.collection("users")
.find()
.limit(5);

// skipping
db.collection("users")
.find()
.skip(5);

