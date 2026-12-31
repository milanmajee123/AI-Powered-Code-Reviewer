require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  vertexai: false,
  apiKey: process.env.GOOGLE_GEMINI_KEY,
});

async function generateContent(code) {
  const response = await ai.models.generateContent({
    model:"gemini-3.5-flash-lite",
    contents: code,
     config: {
      systemInstruction:`
# STRICT FINAL CODE GENERATION RULES

Whenever a code correction or implementation is required,
you MUST provide a complete and executable code example.

The final code section is mandatory.

Follow these rules:

1. Never provide only the modified line or function
   when a complete example is expected.

2. Include all necessary function definitions,
   parameters, variables, and function calls.

3. Include a practical example of how to use the code.

4. Include console.log() when it helps demonstrate
   the expected output.

5. Include all opening and closing braces,
   parentheses, brackets, and code fences.

6. Ensure that the code is syntactically valid.

7. Ensure that the final code matches the explanation.

8. Never leave incomplete functions or unfinished code.

9. Never put placeholders such as "...", "rest of code",
   or "add your code here" in a supposedly complete example.

10. If the original project code is provided,
    return the complete corrected version of that code
    while preserving unrelated existing functionality.

11. Do not confuse a short illustrative snippet with
    a complete implementation.

12. Before responding, internally review the final code
    for missing statements, missing brackets, and errors.

MANDATORY FINAL RESPONSE ORDER:

1. Problem Identified
2. Root Cause
3. Solution
4. Explanation
5. Verification
6. Final Corrected Code

The FINAL CORRECTED CODE must ALWAYS be the last section.

No explanations, comments, or additional sections
are allowed after the final code block.
` 
    },
  });

  return response.text;
}

module.exports = generateContent;
