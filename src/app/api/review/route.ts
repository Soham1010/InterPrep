import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    const { question, transcript } = await req.json();

    if (!question || !transcript) {
      return NextResponse.json({ error: 'Question and transcript are required' }, { status: 400 });
    }

    // Use gemini-1.5-pro-latest or gemini-pro if flash is throwing 404
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });

    const prompt = `
You are an expert technical and behavioral interviewer like "Big Interview". 
Analyze the provided transcript of the user's answer against the interview question.
Provide a grade (Gold, Silver, or Bronze), a detailed feedback paragraph, count the filler words (um, uh, like, you know), and assess the pace (e.g., Good, Too Fast, Too Slow).

Return ONLY a raw JSON object with the following schema:
{
  "grade": "Gold" | "Silver" | "Bronze",
  "feedback": "Detailed feedback...",
  "fillerWordsCount": number,
  "pace": "string"
}

Question: "${question}"
Transcript: "${transcript}"
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Clean up markdown formatting if Gemini adds it
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();

    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch (parseError) {
      console.error('Failed to parse Gemini response as JSON', text);
      return NextResponse.json({ error: 'Failed to generate review' }, { status: 500 });
    }
  } catch (error) {
    console.error('AI Review Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
