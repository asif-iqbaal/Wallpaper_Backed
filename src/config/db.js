import mongoose from 'mongoose';

const connectDB = async() =>{
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL);

        console.log(`mongo DB is connected success_fully ${connection.connection.host}`);
    } catch (error) {
        console.log("Connectiojn failed :",error.message);
        process.exit(1);
    }
}

export default connectDB;