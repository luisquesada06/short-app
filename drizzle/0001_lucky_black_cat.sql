CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nombre" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" varchar(255) NOT NULL,
	"fecha_nacimiento" timestamp,
	"profesion" varchar(255),
	"estado" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "links" ALTER COLUMN "original_url" SET DATA TYPE varchar(1000);--> statement-breakpoint
ALTER TABLE "links" ALTER COLUMN "slug" SET DATA TYPE varchar(50);--> statement-breakpoint
ALTER TABLE "links" ALTER COLUMN "user_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "links" ADD COLUMN "short_url" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "links" ADD COLUMN "estado" boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE "links" ADD COLUMN "fecha_deshabilitacion" timestamp;--> statement-breakpoint
ALTER TABLE "links" ADD COLUMN "updated_at" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "links" ADD CONSTRAINT "links_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;