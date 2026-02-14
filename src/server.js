const app =require('./app.js')
const mongoose=require('./config/database.js')
const { PORT } = require('./config/env.js');

app.listen(PORT, async() => {
    await mongoose;
    console.log(`Server is running on port ${PORT}`);
});
