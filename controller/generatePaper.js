import customResponse from "../utilis/customeResponse.js";
import OpenAI from "openai";



export async function generatePaper(req, res) {
  const openai = new OpenAI({
 apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})
console.log(process.env.GROQ_API_KEY)

  const {topic, content, difficulty} = req.body;

  if(!topic || !content || !difficulty){
    return customResponse(res,400,false,"Topic, content, and difficulty are required",null,null);
  }
  try{
    const prompt = `
You are an expert question paper generator.

Generate a question paper on the following:
- Topic: ${topic}
- Content: ${content}
- Difficulty: ${difficulty}

Generate exactly:

5 Multiple Choice Questions (MCQs)
- Each MCQ should have 4 options (A, B, C, D)
- Mark the correct answer clearly

3 Short Answer Questions
- Questions should require 2–4 line answers

2 Reasoning / Application-based Question
- Should test deep understanding

Rules:
- Questions must be strictly based on the given content only
- Adjust difficulty according to the level provided
- Avoid repetition
- Keep language clear and student-friendly
- Do not add any disclaimer or introductory message, just start the question paper directly
`
    const response = await openai.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: prompt
      },
      {
        role: "user",
        content: `Topic: ${topic}\nContent: ${content}`
      }
    ]
  });

    const reply = response.choices[0].message.content;

    // console.log("AI RESPONSE:", reply);

    return customResponse(
      res,
      200,
      true,
      "Question paper generated",
      null,
      reply,
    );

  }catch (err) {
  console.error("Error:", err);
  return customResponse(
    res,
    500,
    false,
    "Internal Server Error",
    err,
    null
  );
}
}