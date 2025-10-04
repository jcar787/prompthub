CREATE TABLE "summaries" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" varchar(36) NOT NULL,
	"input_text" text NOT NULL,
	"tl_dr" text NOT NULL,
	"action_items" text[],
	"sentiment" varchar(20),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
