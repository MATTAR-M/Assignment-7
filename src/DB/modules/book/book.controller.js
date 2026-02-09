import { Router } from "express";
import * as BS from "./book.service.js"
const bookRouter = Router();

bookRouter.post("/books", BS.createBooksCollection);
bookRouter.post("/books/index", BS.createBookIndex);
bookRouter.post("/books/batch", BS.batchInsertBooks);
bookRouter.patch("/books/:title", BS.updateBookYear);
bookRouter.get("/books/title", BS.getBookByTitle);
bookRouter.get('/books/year',BS.getBooksByYearRange)
bookRouter.get('/books/genre',BS.getBooksByGenre)
bookRouter.get("/books/skip-limit",BS.bookSkip)
bookRouter.get('/books/execlude-genre',BS.execludeGenre)
bookRouter.delete('/books/before-year',BS.deleteBooks)
bookRouter.get('/books/aggregate1',BS.aggregateBooks1)
bookRouter.get('/books/aggregate2',BS.aggregateBooks2)
bookRouter.get('/books/aggregate3',BS.aggregateBooks3)
bookRouter.get('/books/aggregate4',BS.aggregateBooks4)
export default bookRouter;