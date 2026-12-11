import type { SelectMessage } from "../db/schema/messages.schema.js";
import type { AgentInvokerType } from "../types/agentInvoker.types.js";
import type { IntentAgentType } from "./intentAgent.js"

export async function buildAgentInvoker(agent: IntentAgentType): Promise<AgentInvokerType> {

  async function invoke(messages: SelectMessage[], inventoriedModelNumbers: string[], title?: string ) {

    // console.log("---BUILD AGENT---")
    // console.log("INVENTORIED MODELS:")
    // console.log(inventoriedModelNumbers)
    console.log("MESSAGES PASSED IN:")
    console.log(messages)
    try {
      const response = await agent.invoke({
        title,
        initialMessage: messages.map(msg => ({...msg,content: msg.content.replaceAll("-","")})),
        inventoryStore: inventoriedModelNumbers
      })
      console.log("---BUILD AGENT COMPLETE---")
      console.log("BUILD AGENT RESULT:")
      console.log(response)
      return response      
    } catch (error) {
      console.log("ERROR IN INVOKER")
      console.log("---BUILD AGENT COMPLETE---")
      throw error
    }
  }  
  return {
    invoke
  }
}

export type AgentInvoker = Awaited<ReturnType<typeof buildAgentInvoker>>