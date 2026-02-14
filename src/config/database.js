const mongoose = require('mongoose');
const { MONGO_URL } = require('./env.js');

mongoose
.connect(MONGO_URL)
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((error)=>{
    console.log('Error connecting to MongoDB:', error);
});

module.exports = mongoose;
