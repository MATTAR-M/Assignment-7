import express from "express";
import checkConnection from "./DB/connectionDB.js";
import userRouter from "./DB/modules/user/user.controller.js";
import bookRouter from "./DB/modules/book/book.controller.js";
import authorRouter from "./DB/modules/author/author.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());
  checkConnection();
  app.use('/author',authorRouter)
  app.use('/',bookRouter)
  app.use("/users", userRouter);
  app.get("/", (req, res) => res.send("Hello World!"));
  app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({ message: `404 page ${req.originalUrl} not found` });
  });
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};

export default bootstrap;
