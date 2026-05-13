import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const EXPENSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    amount: { type: Type.NUMBER, description: "Xarajat miqdori" },
    currency: { type: Type.STRING, description: "Valyuta (USD yoki UZS)" },
    category: { 
      type: Type.STRING, 
      enum: ["Ovqat", "Transport", "O'yin-kulgi", "Kommunal", "Sayohat", "Ta'lim", "Boshqa"],
      description: "Xarajat kategoriyasi" 
    },
    description: { type: Type.STRING, description: "Xarajat haqida qisqacha ma'lumot" },
    date: { type: Type.STRING, description: "Xarajat sanasi (ISO formatda, agar ko'rsatilmagan bo'lsa bugun)" }
  },
  required: ["amount", "currency", "category", "description"]
};

export const parseExpenseAI = async (text) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Quyidagi matndan xarajat ma'lumotlarini ajratib ol: "${text}". Bugungi sana: ${new Date().toLocaleDateString()}. Agar valyuta aniq bo'lmasa, UZS deb hisobla.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: EXPENSE_SCHEMA,
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI parsing error:", error);
    throw error;
  }
};

export const getFinancialAdvice = async (history, budget) => {
  try {
    const totalSpent = history.reduce((acc, curr) => acc + (curr.currency === 'USD' ? curr.amount : curr.amount / 12500), 0);
    const categoryBreakdown = history.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    const prompt = `Men o'z moliyaviy holatim haqida maslahat olmoqchiman. 
      Budjet: $${budget}. 
      Jami sarflandi (taxminan USD): $${totalSpent.toFixed(2)}. 
      Kategoriyalar bo'yicha: ${JSON.stringify(categoryBreakdown)}.
      Menga o'zbek tilida qisqa, aqlli va motivatsiya beruvchi 3 ta moliyaviy maslahat ber. 
      Maslahatlar konkret va tahliliy bo'lsin.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("AI Advice error:", error);
    return "Hozircha maslahat bera olmayman, iltimos keyinroq urinib ko'ring.";
  }
};

export const chatWithAI = async (message, history) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "Siz aqlli moliyaviy yordamchisiz. Ismingiz 'Moliya AI'. Foydalanuvchiga xarajatlarini boshqarishda, tejashda va moliyaviy savodxonligini oshirishda yordam berasiz. Hamma javoblar faqat O'ZBEK tilida bo'lishi shart. Javoblar qisqa, aniq va foydali bo'lsin.",
      },
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("AI Chat error:", error);
    return "Kechirasiz, tizimda xatolik yuz berdi.";
  }
};
