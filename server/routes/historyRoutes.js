import express from "express";
import ResumeAnalysis from "../models/ResumeAnalysis.js";

const router = express.Router();

// Get All Analysis History

router.get("/", async (req, res) => {

    try {

        const history =
            await ResumeAnalysis
                .find()
                .sort({
                    createdAt: -1
                });

        res.status(200).json({

            success: true,

            count: history.length,

            history

        });

    }
    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                "Error Fetching History"

        });

    }

});

export default router;