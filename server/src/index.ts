const express= require("express");
const cors = require("cors");
import router from "./routes/taskRoutes";

const PORT = process.env.PORT || 8000;
const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/tasks',router);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})