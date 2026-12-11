import ollama, { type Message} from "ollama"
import type { ChatModels } from "../types/api.types.js"
// import type { ChatModels } from "../types/types.js"

export const checkOllamaReachable = async () => {
  try {
    const res = await fetch("http://localhost:11434")
    return res.ok     
  } catch (error) {
    throw error
  }
}


export const checkModelAvailble = async () => {
  try {
    const response = await fetch("http://localhost:11434/api/tags")
    // console.log("MODELS: ")
    // console.log(response)
    if(!response) throw new Error("Zero models available.")
    const data = (await response.json()) as ChatModels
    // const models = data.models.filter(model =>
    // model.name.includes("qwen")
    // );
    // console.log("LLAMA MODELS FOUND:", models.map(model => model.name));

    if(data.models.some(model => model.name.includes("llama"))) return true
  } catch (error) {
    throw error    
  }
}
