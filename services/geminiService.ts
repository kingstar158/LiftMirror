
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getLifeInsights = async (age: number, daysPassed: number): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
    用户当前 ${age.toFixed(1)} 岁，已经度过了 ${daysPassed} 天。
    假设总寿命为 100 年。
    请根据他们当前的人生阶段（如：孩童、青少年、青年、中年、老年），
    提供一段深刻的哲学反思和一条鼓励性的建议。
    要求：
    1. 必须使用中文回答。
    2. 语气应冷静、坚定且充满慈悲（类似斯多葛学派）。
    3. stageName 应该是该阶段的雅致中文名称（如“而立之年”、“知天命”等）。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            stageName: { type: Type.STRING, description: "当前人生阶段的雅称" },
            insight: { type: Type.STRING, description: "对该年龄段的哲学思考" },
            advice: { type: Type.STRING, description: "一条实用的生活建议" }
          },
          required: ["stageName", "insight", "advice"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      stageName: "旅途中",
      insight: "时间是唯一的真相。每一刻都是全新的开始。",
      advice: "关注当下，因为这是你唯一拥有的时刻。"
    };
  }
};
