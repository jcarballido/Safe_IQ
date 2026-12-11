import { and, eq, sql } from "drizzle-orm";
import { db } from "./client.js";
import { conversations, type InsertConversation, type SelectConversation } from "./schema/conversations.schema.js";
import { messages, type InsertMessage } from "./schema/messages.schema.js";

export async function buildQueries() {

  async function createConversation(supabaseUserId: string, tempId: string) {
    const result = await db
      .insert(conversations)
      .values({supabaseUserId, tempId})
      .returning({newConversationId: conversations.id})    
    return result
  }

  async function getConversationMetadata(userId: SelectConversation["supabaseUserId"]) {
    const result = await db
      .select({
        conversationId: {
          temp: conversations.tempId,
          storage: conversations.id
        },
        title: conversations.title
      })
      .from(conversations)
      .leftJoin(messages, eq(messages.conversationId, conversations.id))
      .where(
        eq(conversations.supabaseUserId, userId)
      )
      .groupBy(conversations.id, conversations.tempId, conversations.title)
      .orderBy(
        sql`max(${messages.createdAt}) desc nulls last`,
        sql`max(${messages.id}) desc nulls last`
      )
    return result
  }

  async function addMessage(newMessage: InsertMessage, userId: SelectConversation["supabaseUserId"]) {
    const check = await db
      .select({
        conversationId: conversations.id
      })
      .from(conversations)
      .where(
        and(
          eq(conversations.id, newMessage.conversationId ),
          eq(conversations.supabaseUserId, userId)
        )
      )

    if(check.length === 0) throw new Error("UNAUTHORIZED REQUEST")

    const result = await db
      .insert(messages)
      .values(newMessage)
      .returning()
    return result    
  }

  async function getStoredConversation(conversationId:SelectConversation["id"], userId: SelectConversation["supabaseUserId"]) {
    const result = await db 
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.id, conversationId),
          eq(conversations.supabaseUserId, userId)
        )
      )
    return result
   } 


  async function getStoredMessages(id:SelectConversation["id"]) {
    const result = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId,id))
    return result
  }

  async function assignConversationTitle(title: string, storedConverationId: number) {
    await db
    .update(conversations)
    .set({title})
    .where(eq(conversations.id, storedConverationId))    
  }

  async function deleteStoredConversation(conversationId: SelectConversation["id"], userId: SelectConversation["supabaseUserId"]) {
    return await db.transaction(async (tx) => {
      const [conversation] = await tx
        .select({ id: conversations.id })
        .from(conversations)
        .where(
          and(
            eq(conversations.id, conversationId),
            eq(conversations.supabaseUserId, userId)
          )
        )

      if(!conversation) return null

      await tx
        .delete(messages)
        .where(eq(messages.conversationId, conversationId))

      await tx
        .delete(conversations)
        .where(eq(conversations.id, conversationId))

      return conversation.id
    })
  }

  return {
    createConversation,
    getConversationMetadata,
    addMessage,
    getStoredConversation,
    getStoredMessages,
    assignConversationTitle,
    deleteStoredConversation
  }
}

export type QueriesType = Awaited<ReturnType<typeof buildQueries>>