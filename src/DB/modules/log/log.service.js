import logModel from "../../Models/logs.model.js";

export const createCappedLogs = async (req, res) => {
    try {
        await logModel.createCollection();
        return res.status(201).json({ "ok": 1 });
    } catch (error) {
        return res.status(500).json({ 
            message: "Error creating capped collection", 
            error: error.message 
        });
    }
};
export const insertLog = async (req, res) => {
    try {
        const result = await logModel.create(req.body);
        
        return res.status(201).json({
            acknowledged: true,
            insertedId: result._id
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};