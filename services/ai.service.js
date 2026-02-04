const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

async function generateCaption(base64ImageFile) {

const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents:contents,
    config: {
      systemInstruction:
      "your are the social media manager you have to generate short 50 word caption for the given image",
    },
  });

  return response.text;
}

module.exports = { generateCaption };
