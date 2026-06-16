const mongoose = require('mongoose');

const connectDB = async () => {
    try {

        console.log("MONGO_URI =", process.env.MONGO_URI);

        const conn = await mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000
});

        console.log(`MongoDB Connected: ${conn.connection.host}`);

    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        console.log('⚠ Running without database - some features may be limited');
    }
};

module.exports = connectDB;