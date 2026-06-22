import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
    {
        fileName: String,

        skills: [String],

        overallScore: Number,

        strengths: [String],

        weaknesses: [String],

        spellingMistakes: [String],

        grammarMistakes: [String],

        matchedSkills: [String],

        missingSkills: [String],

        matchPercentage: Number,

        suggestions: [String]
    },
    {
        timestamps: true
    }
);

export default mongoose.model(
    "ResumeAnalysis",
    resumeAnalysisSchema
);