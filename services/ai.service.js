const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

async function generateCaption(base64ImageFile) {
  const contents = [
    {
      text: "Summarize this resume rank this according to mern developer and mark this resume with in total 100 marks",
    },
    {
      inlineData: {
        mimeType: "application/pdf",
        data: base64ImageFile,
      },
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    config: {
      systemInstruction:
        "you are a resume analyzer bot. your task is to analyze the resume and give marks out of 100 according to mern developer skills show that in the proper table format",
    },
  });

  return response.text;
}

module.exports = { generateCaption };
