import { useEffect, useState } from "react";
import API from "../services/api";

function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        try {

            const response =
                await API.get("/history");

            setHistory(
                response.data.history
            );

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="p-8">

            <h1 className="text-4xl font-bold mb-8">
                Resume History
            </h1>

            {history.map((item) => (

                <div
                    key={item._id}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-6"
                >

                    <div className="grid grid-cols-2 gap-4 mb-4">

                        <div className="bg-blue-50 p-4 rounded-xl">

                            <h3 className="font-bold">
                                Match Percentage
                            </h3>

                            <p className="text-2xl text-blue-600 font-bold">
                                {item.matchPercentage}%
                            </p>

                        </div>

                        <div className="bg-green-50 p-4 rounded-xl">

                            <h3 className="font-bold">
                                Overall Score
                            </h3>

                            <p className="text-2xl text-green-600 font-bold">
                                {item.overallScore || 0}/100
                            </p>

                        </div>

                    </div>

                    <p className="text-sm text-gray-500 mb-4">
                        {new Date(
                            item.createdAt
                        ).toLocaleString()}
                    </p>

                    <h3 className="font-bold mb-2">
                        💪 Strengths
                    </h3>

                    <ul className="mb-4 list-disc ml-6">

                        {item.strengths?.map(
                            (s, index) => (
                                <li key={index}>
                                    {s}
                                </li>
                            )
                        )}

                    </ul>

                    <h3 className="font-bold mb-2">
                        ⚠ Weaknesses
                    </h3>

                    <ul className="mb-4 list-disc ml-6">

                        {item.weaknesses?.map(
                            (s, index) => (
                                <li key={index}>
                                    {s}
                                </li>
                            )
                        )}

                    </ul>

                    <h3 className="font-bold mb-2">
                        🛠 Skills
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">

                        {item.skills?.map(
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

                    <h3 className="font-bold mb-2">
                        ✅ Matched Skills
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">

                        {item.matchedSkills?.map(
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

                    <h3 className="font-bold mb-2">
                        ❌ Missing Skills
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">

                        {item.missingSkills?.map(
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

                    <h3 className="font-bold mb-2">
                        🚀 Suggestions
                    </h3>

                    <ul className="list-disc ml-6">

                        {item.suggestions?.map(
                            (s, index) => (
                                <li key={index}>
                                    {s}
                                </li>
                            )
                        )}

                    </ul>

                </div>

            ))}

        </div>

    );

}

export default History;