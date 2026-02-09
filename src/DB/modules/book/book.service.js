import bookModel from "../../Models/books.model.js";
import logModel from "../../Models/logs.model.js";

export const createBooksCollection = async (req, res) => {
  try {
    await bookModel.createCollection();
    res.status(201).json({ ok: 1 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const createBookIndex = async (req, res) => {
  try {
    await bookModel.createIndexes();
    return res.status(200).send("title_1");
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const batchInsertBooks = async (req, res) => {
  try {
    const result = await bookModel.insertMany(req.body);
    const insertedIds = {};
    result.forEach((doc, index) => {
      insertedIds[index] = doc._id;
    });
    res.status(201).json({
      acknowledged: true,
      insertedIds: insertedIds,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const updateBookYear = async (req, res) => {
  try {
    const { title } = req.params;
    const result = await bookModel.updateOne(
      { title: title },
      { $set: { year: 2022 } }
    );

    return res.status(200).json({
      acknowledged: result.acknowledged,
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getBookByTitle = async (req, res) => {
  try {
    const { title } = req.query;
    const book = await bookModel.findOne({ title });

    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getBooksByYearRange = async (req, res) => {
  try {
    const { from, to } = req.query;
    const fromYear = Number(from);
    const toYear = Number(to);
    if (isNaN(fromYear) || isNaN(toYear)) {
      return res.status(400).json({
        message:
          "Please provide valid numbers for both 'from' and 'to' parameters.",
      });
    }
    const books = await bookModel.find({
      year: {
        $gte: fromYear,
        $lte: toYear,
      },
    });
    if (books.length === 0) {
      return res.status(404).json({
        message: `No books were found published between ${fromYear} and ${toYear}.`,
      });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getBooksByGenre = async (req, res, next) => {
  try {
    const { genre } = req.query;
    const books = await bookModel.find({ genres: genre });
    if (books.length === 0) {
      return res
        .status(404)
        .json({ message: `books not found for this genre` });
    }
    res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const bookSkip = async (req, res, next) => {
  try {
    const books = await bookModel.find().sort({ year: -1 }).skip(2).limit(3);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const execludeGenre = async (req, res, next) => {
  try {
    const books = await bookModel.find({
      genre: { $nin: ["Horror", "Science Fiction"] },
    });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBooks = async (req, res, next) => {
  try {
    const { year } = req.query;
    const targetYear = Number(year);
    const books = await bookModel.deleteMany({ year: { $lt: targetYear } });
    return res.status(200).json({
      acknowledged: books.acknowledged,
      deletedCount: books.deletedCount,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const aggregateBooks1 = async (req, res, next) => {
  try {
    const books = await bookModel.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } },
    ]);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const aggregateBooks2 = async (req, res, next) => {
  try {
    const books = await bookModel.aggregate([
      { $match: { year: { $gt: 2005 } } },
      {
        $project: {
          _id: 0,
          title: 1,
          author: 1,
          year: 1,
        },
      },
    ]);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const aggregateBooks3 = async (req, res) => {
  try {
    const books = await bookModel.aggregate([
      { $unwind: "$genres" },
      { $project: { _id: 0, title: 1, genres: 1 } },
    ]);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
export const aggregateBooks4 = async (req, res) => {
  try {
    const logsWithBooks = await logModel.aggregate([
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book_details",
        },
      },
      {
        $project: {
          _id: 0,
          action: 1,
          "book_details.title": 1,
          "book_details.author": 1,
          "book_details.year": 1,
        },
      },
    ]);
    return res.status(200).json(logsWithBooks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
