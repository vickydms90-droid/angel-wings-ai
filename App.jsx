import React, { useState } from "react";

export default function AngelWingsAI() {
  const [projectTopic, setProjectTopic] = useState("");
  const [pptTopic, setPptTopic] = useState("");
  const [output, setOutput] = useState("");

  const generateProjectDemo = () => {
    setOutput(
      `📘 Demo Project Output

Title: ${projectTopic}

• Introduction
• Definition and meaning
• Key points explained simply
• Real-life examples
• Conclusion

🚀 Real AI will be activated soon`
    );
  };

  const generatePPTDemo = () => {
    setOutput(
      `📊 Demo PPT (10 Slides)

1. Title Slide – ${pptTopic}
2. Introduction
3. Definition
4. Key Concepts
5. Examples
6. Advantages
7. Disadvantages
8. Applications
9. Summary
10. Conclusion

🚀 Real AI PPT generation coming soon`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-6">
      
      {/* Coming Soon Banner */}
      <div className="bg-indigo-600 text-white text-center py-2 rounded-xl mb-6">
        🚀 AI Features Coming Soon — Free for Students
      </div>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-2">
          Angel Wings – Students Store
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Free AI tools to help students create projects & PPTs faster
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Project Generator */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-3">📘 Project Generator</h2>
            <input
              className="w-full border rounded-xl p-3"
              placeholder="Enter project topic"
              value={projectTopic}
              onChange={(e) => setProjectTopic(e.target.value)}
            />
            <button
              onClick={generateProjectDemo}
              className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-xl"
            >
              Generate (Demo)
            </button>
          </div>

          {/* PPT Generator */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-3">📊 PPT Generator</h2>
            <input
              className="w-full border rounded-xl p-3"
              placeholder="Enter PPT topic"
              value={pptTopic}
              onChange={(e) => setPptTopic(e.target.value)}
            />
            <button
              onClick={generatePPTDemo}
              className="mt-4 w-full bg-purple-600 text-white py-3 rounded-xl"
            >
              Generate PPT (Demo)
            </button>
          </div>
        </div>

        {output && (
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg whitespace-pre-wrap">
            {output}
          </div>
        )}

        <p className="text-xs text-gray-500 text-center mt-6">
          ⚠️ Educational assistance only. Do not submit AI-generated content directly.
        </p>
      </div>
    </div>
  );
}
