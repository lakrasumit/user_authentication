import mongoose, { mongo } from 'mongoose';

const connectDb = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/');
        console.log('MongoDb connected');
    } catch {
        console.log('DB connection failed');
        process.exit(1);
    }
}

export default connectDb;