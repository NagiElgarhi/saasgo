import { GoogleGenAI, GenerateContentParameters } from "@google/genai";

interface ImagePart {
    data: string;
    mimeType: string;
}

/**
 * Gets a response from the Gemini AI based on user input and section content.
 * @param userInput The user's question.
 * @param sectionContent The content of the current e-book section.
 * @param image Optional image object with base64 data and mimeType.
 * @returns A promise that resolves to the AI's text response.
 * @throws An error if the API call fails.
 */
export async function getAiResponse(userInput: string, sectionContent: string, image?: ImagePart): Promise<string> {
    try {
        // API key is now sourced directly from environment variables as per guidelines.
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
        
        let systemInstruction: string;
        let contents: GenerateContentParameters['contents'];

        if (image) {
             systemInstruction = `أنت مساعد خبير لكتاب "ثورة SaaS". مهمتك هي وصف الصورة المقدمة وشرح علاقتها بالنص المرفق من الكتاب. إذا لم تكن الصورة مرتبطة بالنص، فقم بوصف الصورة فقط. أجب دائمًا بلغة عربية فصحى وواضحة.
            النص المرجعي هو:
            ---
            ${sectionContent}
            ---`;
            
            const imagePart = {
                inlineData: {
                    mimeType: image.mimeType,
                    data: image.data,
                },
            };
            const textPart = { text: userInput || "صف هذه الصورة في سياق النص المقدم." };
            contents = { parts: [textPart, imagePart] };

        } else {
            systemInstruction = `أنت مساعد خبير متخصص في محتوى الكتاب المقدم لك.
            مهمتك هي الإجابة على سؤال المستخدم بناءً **فقط وحصريًا** على النص المقدم أدناه.
            **لا تستخدم أي معرفة خارجية على الإطلاق.**
            إذا لم تكن الإجابة موجودة بشكل واضح وصريح في النص، يجب عليك الرد بـ: "لا يمكنني الإجابة على هذا السؤال بناءً على النص المقدم."
            أجب دائمًا بلغة عربية فصحى وواضحة.
            
            النص الذي يجب الاعتماد عليه هو:
            ---
            ${sectionContent}
            ---`;
            contents = userInput;
        }
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            },
        });

        return response.text;
    } catch (err) {
        console.error("Gemini Service Error:", err);
        // Re-throw the error to be caught by the calling component
        throw new Error((err as Error).message || "An unknown error occurred with the AI service.");
    }
}