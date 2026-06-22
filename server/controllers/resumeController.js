
// import { extractSkills } from "../utils/extractSkills.js";
// import { matchJobDescription } from "../utils/jdMatcher.js";
// import ResumeAnalysis from "../models/ResumeAnalysis.js";

// export const uploadResume = async (req, res) => {

//     try {

//         const {
//             resumeText = "",
//             jobDescription = ""
//         } = req.body;

//         if (!resumeText) {

//             return res.status(400).json({

//                 success: false,

//                 message:
//                     "Resume text is required"

//             });

//         }

//         const skills =
//             extractSkills(resumeText);

//         const jdResult =
//             matchJobDescription(
//                 skills,
//                 jobDescription
//             );

//         const overallScore =
//             Math.min(
//                 100,
//                 jdResult.matchPercentage + 10
//             );

//         const strengths =
//             jdResult.matchedSkills.map(
//                 skill =>
//                     `Strong knowledge of ${skill}`
//             );

//         const weaknesses =
//             jdResult.missingSkills.map(
//                 skill =>
//                     `Missing ${skill}`
//             );

//         const suggestions = [];

//         if (
//             jdResult.missingSkills.length > 0
//         ) {

//             suggestions.push(
//                 "Learn missing skills from the Job Description"
//             );

//         }

//         suggestions.push(
//             "Add more projects to improve ATS score"
//         );

//         suggestions.push(
//             "Keep resume updated with latest technologies"
//         );

//         const savedAnalysis =
//             await ResumeAnalysis.create({

//                 skills,

//                 overallScore,

//                 strengths,

//                 weaknesses,

//                 matchedSkills:
//                     jdResult.matchedSkills,

//                 missingSkills:
//                     jdResult.missingSkills,

//                 matchPercentage:
//                     jdResult.matchPercentage,

//                 suggestions

//             });

//         res.status(200).json({

//             success: true,

//             analysisId:
//                 savedAnalysis._id,

//             skills,

//             overallScore,

//             strengths,

//             weaknesses,

//             matchedSkills:
//                 jdResult.matchedSkills,

//             missingSkills:
//                 jdResult.missingSkills,

//             matchPercentage:
//                 jdResult.matchPercentage,

//             suggestions

//         });

//     }
//     catch (error) {

//         console.log(error);

//         res.status(500).json({

//             success: false,

//             error:
//                 error.message

//         });

//     }

// };


import { PdfReader } from "pdfreader";
import { extractSkills } from "../utils/extractSkills.js";
import { matchJobDescription } from "../utils/jdMatcher.js";
import ResumeAnalysis from "../models/ResumeAnalysis.js";

const extractPDFText = (filePath) => {

    return new Promise((resolve, reject) => {

        let text = "";

        new PdfReader().parseFileItems(
            filePath,

            (err, item) => {

                if (err) {

                    reject(err);

                }

                else if (!item) {

                    resolve(text);

                }

                else if (item.text) {

                    text += item.text + " ";

                }

            }
        );

    });

};

export const uploadResume = async (req, res) => {

    try {

        console.log("FILE DATA:");
        console.log(req.file);

        console.log("BODY DATA:");
        console.log(req.body);

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message:
                    "Resume PDF is required"

            });

        }

        const {
            jobDescription = ""
        } = req.body;

        const resumeText =
            await extractPDFText(
                req.file.path
            );

        console.log(
            "===== RESUME TEXT ====="
        );

        console.log(resumeText);

        if (!resumeText.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Could not extract text from PDF"

            });

        }

        const skills =
            extractSkills(
                resumeText
            );

        const jdResult =
            matchJobDescription(
                skills,
                jobDescription
            );

        const overallScore =
            Math.min(
                100,
                jdResult.matchPercentage + 10
            );

        const strengths =
            jdResult.matchedSkills.map(

                skill =>
                    `Strong knowledge of ${skill}`

            );

        const weaknesses =
            jdResult.missingSkills.map(

                skill =>
                    `Missing ${skill}`

            );

        const suggestions = [];

        if (
            jdResult.missingSkills.length > 0
        ) {

            suggestions.push(

                "Learn missing skills from the Job Description"

            );

        }

        suggestions.push(

            "Add more projects to improve ATS score"

        );

        suggestions.push(

            "Keep resume updated with latest technologies"

        );

        const savedAnalysis =
            await ResumeAnalysis.create({

                skills,

                overallScore,

                strengths,

                weaknesses,

                matchedSkills:
                    jdResult.matchedSkills,

                missingSkills:
                    jdResult.missingSkills,

                matchPercentage:
                    jdResult.matchPercentage,

                suggestions

            });

        res.status(200).json({

            success: true,

            analysisId:
                savedAnalysis._id,

            skills,

            overallScore,

            strengths,

            weaknesses,

            matchedSkills:
                jdResult.matchedSkills,

            missingSkills:
                jdResult.missingSkills,

            matchPercentage:
                jdResult.matchPercentage,

            suggestions

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            error:
                error.message

        });

    }

};