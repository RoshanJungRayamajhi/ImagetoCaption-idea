const express = require('express');
const app = express();
require('dotenv').config();
const jwt = require("jsonwebtoken")
const cookie = require("cookie-parser")
const port = 3000;
const bodyParser = require('body-parser');
const indexRouter = require('./routes/index.route');
const userRouter = require('./routes/user.route');
const postRouter = require('./routes/post.route');

const connectDB = require('./db/db');



app.use(cookie())
app.use(express.json())

app.use("/",indexRouter);
app.use("/api/auth",userRouter);
app.use("/api/posts",postRouter);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  connectDB();
 
});