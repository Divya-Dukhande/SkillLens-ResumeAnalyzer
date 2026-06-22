

import { useState } from "react";
import API from "../services/api";

function Dashboard() {

    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {

        if (!file) {
            alert("Please Upload Resume");
            return;
        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("resume", file);
            formData.append(
                "jobDescription",
                jobDescription
            );

            const response =
                await API.post(
                    "/resume/upload",
                    formData,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data"
                        }
                    }
                );

            setResult(response.data);

        }
        catch (error) {

            console.log(error);

            alert(
                JSON.stringify(
                    error?.response?.data
                )
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="mb-8">

                    <h1 className="text-5xl font-bold text-slate-800 mb-2">
                        Resume Match Score
                    </h1>

                    <p className="text-lg text-gray-600">
                        AI + NLP Based Resume Analyzer
                    </p>

                </div>

                {/* Instruction Card */}

                <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

                    <h2 className="text-2xl font-bold mb-4">
                        ⚠ Important Instructions
                    </h2>

                    <ul className="space-y-2 text-gray-700">

                        <li>
                            📄 Only PDF resumes are accepted
                        </li>

                        <li>
                            🤖 Resume analyzed using NLP
                        </li>

                        <li>
                            📊 ATS Style Resume Scoring
                        </li>

                    </ul>

                </div>

                {/* Upload Section */}

                <div className="bg-white rounded-3xl shadow-lg p-8">

                    <h2 className="text-2xl font-bold mb-4">
                        Upload Resume
                    </h2>

                    <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) =>
                            setFile(e.target.files[0])
                        }
                        className="border p-3 w-full rounded-xl"
                    />

                    {file && (

                        <p className="mt-3 text-green-600 font-medium">
                            ✅ {file.name}
                        </p>

                    )}

                    <h2 className="text-2xl font-bold mt-8 mb-4">
                        Job Description
                    </h2>

                    <textarea
                        rows="8"
                        value={jobDescription}
                        onChange={(e) =>
                            setJobDescription(
                                e.target.value
                            )
                        }
                        placeholder="Paste Job Description Here..."
                        className="border p-4 w-full rounded-xl"
                    />

                    <button
                        onClick={handleAnalyze}
                        className="mt-6 px-8 py-4 rounded-2xl text-white font-bold bg-gradient-to-r from-orange-500 to-pink-500 hover:scale-105 transition"
                    >

                        {loading
                            ? "Analyzing..."
                            : "Analyze Resume"}

                    </button>

                </div>

                {/* Result Section */}

                {result && (

                    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

                        <h2 className="text-3xl font-bold mb-6">
                            Analysis Result
                        </h2>

                        {/* Score Cards */}

                        <div className="grid md:grid-cols-2 gap-4 mb-8">

                            <div className="bg-blue-50 p-5 rounded-2xl">

                                <h3 className="font-bold">
                                    Match Percentage
                                </h3>

                                <p className="text-4xl font-bold text-blue-600">
                                    {result.matchPercentage}%
                                </p>

                            </div>

                            <div className="bg-green-50 p-5 rounded-2xl">

                                <h3 className="font-bold">
                                    Overall Score
                                </h3>

                                <p className="text-4xl font-bold text-green-600">
                                    {result.overallScore}/100
                                </p>

                            </div>

                        </div>

                        {/* Strengths */}

                        <h3 className="text-xl font-bold mb-2">
                            💪 Strengths
                        </h3>

                        <ul className="mb-6 list-disc ml-6">

                            {result.strengths?.map(
                                (item, index) => (

                                    <li key={index}>
                                        {item}
                                    </li>

                                )
                            )}

                        </ul>

                        {/* Weaknesses */}

                        <h3 className="text-xl font-bold mb-2">
                            ⚠ Weaknesses
                        </h3>

                        <ul className="mb-6 list-disc ml-6">

                            {result.weaknesses?.map(
                                (item, index) => (

                                    <li key={index}>
                                        {item}
                                    </li>

                                )
                            )}

                        </ul>

                        {/* Skills */}

                        <h3 className="text-xl font-bold mb-3">
                            Skills
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-6">

                            {result.skills?.map(
                                (skill, index) => (

                                    <span
                                        key={index}
                                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                                    >
                                        {skill}
                                    </span>

                                )
                            )}

                        </div>

                        {/* Matched Skills */}

                        <h3 className="text-xl font-bold mb-3">
                            ✅ Matched Skills
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-6">

                            {result.matchedSkills?.map(
                                (skill, index) => (

                                    <span
                                        key={index}
                                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                                    >
                                        {skill}
                                    </span>

                                )
                            )}

                        </div>

                        {/* Missing Skills */}

                        <h3 className="text-xl font-bold mb-3">
                            ❌ Missing Skills
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-6">

                            {result.missingSkills?.map(
                                (skill, index) => (

                                    <span
                                        key={index}
                                        className="bg-red-100 text-red-700 px-3 py-1 rounded-full"
                                    >
                                        {skill}
                                    </span>

                                )
                            )}

                        </div>

                        {/* Suggestions */}

                        <h3 className="text-xl font-bold mb-3">
                            🚀 Suggestions
                        </h3>

                        <ul className="list-disc ml-6">

                            {result.suggestions?.map(
                                (item, index) => (

                                    <li key={index}>
                                        {item}
                                    </li>

                                )
                            )}

                        </ul>

                    </div>

                )}

            </div>

        </div>

    );

}

export default Dashboard;