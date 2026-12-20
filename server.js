import 'dotenv/config'
import app from "./src/app.js";
import connectDB from './src/config/db.js';

const PORT= process.env.PORT || 5000;

const startServer = async () => {
   try {
     await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on the port ${PORT}`);
    
    })
   } catch (error) {
    console.log("Server connection failed : ", error.message);
    process.exit(1);
   }
};

startServer();