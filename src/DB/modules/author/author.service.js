import authorModel from "../../Models/autors.model.js"

export const createLogsCollection = async (req, res) => {
    try {
        await authorModel.createCollection();
        
        res.status(201).json({ "ok": 1 });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};