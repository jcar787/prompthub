import {pgTable, serial, text, timestamp, varchar} from "drizzle-orm/pg-core";


export const summaries = pgTable("summaries", {
    id: serial("id").primaryKey(),
    userId: varchar("user_id", {length: 36}).notNull(),
    inputText: text("input_text").notNull(),
    tlDr: text("tl_dr").notNull(),
    actionItems: text("action_items").array(), // Postgres text[]
    sentiment: varchar("sentiment", { length: 20}),
    createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull()

})
