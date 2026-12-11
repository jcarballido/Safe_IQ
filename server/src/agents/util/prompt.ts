import ollama, { type Message } from "ollama"
import type { SelectMessage } from "../../db/schema/messages.schema.js"
import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
// import type { AssistantMessageType, UserMessageType } from "../../types/message.types.js"
// import type { SystemMessage } from "@langchain/core/messages"

export async function prompt(initialMessage:ChatCompletionMessageParam[], systemPrompt: string) {

  const messages: ChatCompletionMessageParam[] = [
    {role: "system", content:systemPrompt},
    ...initialMessage
    // {role: "user", content: initialMessage}
  ]



// Initialize client once
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });




  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5.4-mini",
      // model:"gpt-6.2-astra",
      messages,
      response_format: {
        type: "json_object"
      }
    });

    return {
      message: {
        content: response.choices[0]!.message.content ?? ""
      }
    };

  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
}

  // try {
  //   const response = await ollama.chat({
  //     model:process.env.MODEL,
  //     stream: false,
  //     messages,
  //     format:"json"
  //   })

  //   return response

  // } catch (error) {
  //   throw error
  // }
// }


