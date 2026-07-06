import type { State } from "../agents/intentAgentState.js"
import type { SelectMessage } from "../db/schema/messages.schema.js"

export type AgentInvokerType = {
  invoke:(
    message:SelectMessage[],
    modelNumbers: string[],
    title?: string 
  ) => Promise<State>
}