
import { GoogleGenAI } from "@google/genai";
import { Student } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeStudentProgress(student: Student): Promise<string> {
  const model = 'gemini-3-flash-preview';
  
  const historyStr = student.progressHistory.map(p => 
    `Data: ${p.date}, Peso: ${p.weight}kg, Gordura Corporal: ${p.bodyFat}%, Massa Magra: ${p.muscleMass}kg, Cintura: ${p.waist}cm`
  ).join('\n');

  const prompt = `
    Como um Especialista em Fisiologia do Exercício e Personal Trainer Premium, analise o histórico de progresso do meu aluno:
    Nome: ${student.name}
    Objetivo: ${student.goal}
    Idade: ${student.age} anos
    
    Histórico de Evolução:
    ${historyStr}
    
    Forneça um resumo profissional e ALTAMENTE MOTIVADOR em PORTUGUÊS (PT-BR) sobre a evolução deles. 
    Destaque melhorias específicas nos dados e sugira qual deve ser o próximo foco estratégico (ex: ajuste nutricional, aumento de intensidade, recuperação regenerativa).
    Mantenha o tom de um mentor de elite. Seja conciso e direto ao ponto.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Não foi possível gerar a análise no momento.";
  } catch (error) {
    console.error("Erro na API do Gemini:", error);
    return "Erro ao contatar o especialista virtual. Verifique sua conexão.";
  }
}
