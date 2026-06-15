// import type z from "zod"
import { AssistantMessageContentSchema, type AssistantMessageType } from "../../types/message.schema"
import SpecificationTable from "./SpecificationTable"

const AssistantMessage = ({ assistantMessage }: { assistantMessage: AssistantMessageType }) => {
  // try {
  const result = assistantMessage.content
    // const parsed: z.infer<typeof AssistantMessageContentSchema> = JSON.parse(result)
    const validatedResult = AssistantMessageContentSchema.safeParse(result)
    if (validatedResult.error) {
      console.log("ERROR VALIDATING CONTENT: ")
      console.log(validatedResult.error)
      return (
        <div className={` my-8 text-[#e4e4e4]`}>
          <div className={`w-full p-2 rounded-xl`}>
            ERROR WITH DOMAIN DATA
          </div>
        </div>
      )
    }

    const { data } = validatedResult
    const { type, text, data: d } = data 
    
    let message

    if(type === "malicious" || type ===  "out_of_scope"|| type === "related"){
      message = text ?? "I couldn't make sense of this one, please try again."
    }else if(d?.length === 0){
      message = "No results found."
    }else if(type === "similar_products"){
      const t = d.map(entry => {
        const refModels = Object.keys(entry)
        const s1 = refModels.map(mod => {
          return entry[mod]
        })
        const s = s1[0]
        return s
      })
      const t1 = t[0]

      message = <SpecificationTable specs={t1} />
    }else{
      message = <SpecificationTable specs={d ?? []} />
    }

  return (
    <div className={`my-8 text-[#121212] bg-[#E9EAEC] dark:bg-[#232530] rounded-xl border-l-4 border-red-600/70 pl-6 `}>
      <div className={`w-full  p-2 rounded-xl dark:text-[#F2F2F4]`}>
        {message}
      </div>
    </div>    
  )
}

export default AssistantMessage