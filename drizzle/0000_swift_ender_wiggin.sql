CREATE TABLE "links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"original_url" varchar(500) NOT NULL,
	"slug" varchar(20) NOT NULL,
	"user_id" varchar(255) NOT NULL,
	"clicks" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "links_slug_unique" UNIQUE("slug")
);
