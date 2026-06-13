import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";

function CareerMentor() {
    const [studentClass, setStudentClass] = useState("");
    const [interests, setInterests] = useState("");
    const [careerGoal, setCareerGoal] = useState("");

    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState("");

    const generateGuidance = async () => {
        if (!studentClass || !interests || !careerGoal) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);
            setResponse("");

            const ai = new GoogleGenAI({
                apiKey: import.meta.env.VITE_GEMINI_API_KEY,
            });

            const prompt = `
You are an expert career mentor working for NayePankh Foundation.

Student Details:

Class: ${studentClass}
Interests: ${interests}
Career Goal: ${careerGoal}

Format your response in markdown.

Use:

# Career Recommendations

# Skills To Learn

# 1-Month Roadmap

Use bullet points.
Keep response under 250 words.`;

            const result = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
            });

            setResponse(result.text);
        } catch (error) {
            console.error(error);
            setResponse("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="mentor" className="max-w-4xl mx-auto p-6 py-20">
            <h2 className="text-4xl font-bold text-center mb-8">
                AI Career Mentor
            </h2>

            <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">

                <input
                    type="text"
                    placeholder="Class"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    placeholder="Interests"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    placeholder="Career Goal"
                    value={careerGoal}
                    onChange={(e) => setCareerGoal(e.target.value)}
                    className="w-full border p-3 rounded-lg"
                />

                <button
                    onClick={generateGuidance}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg"
                >
                    {loading ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Generating...
                        </div>
                    ) : (
                        "Generate Guidance"
                    )}
                </button>

                {response && (
                    <div className="mt-8 bg-white border border-gray-200 rounded-2xl shadow-md p-8">

                        <h3 className="text-xl font-bold text-blue-600 mb-6">
                            Your Personalized Career Guidance
                        </h3>

                        <div className="prose prose-lg max-w-none">
                            <ReactMarkdown>
                                {response}
                            </ReactMarkdown>
                        </div>

                    </div>
                )}

            </div>
        </section>
    );
}

export default CareerMentor;