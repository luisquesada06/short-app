import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  boolean,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),

  nombre: varchar("nombre", { length: 255 }).notNull(),

  email: varchar("email", { length: 255 }).notNull().unique(),

  password: varchar("password", { length: 255 }).notNull(),

  fechaNacimiento: timestamp("fecha_nacimiento"),

  profesion: varchar("profesion", { length: 255 }),

  estado: boolean("estado").default(true),

  createdAt: timestamp("created_at").defaultNow(),

  updatedAt: timestamp("updated_at").defaultNow(),
});

export const links = pgTable("links", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),

  originalUrl: varchar("original_url", { length: 1000 }).notNull(),

  shortUrl: varchar("short_url", { length: 255 }).notNull(),

  slug: varchar("slug", { length: 50 }).notNull().unique(),

  clicks: integer("clicks").default(0),

  estado: boolean("estado").default(true),

  fechaDeshabilitacion: timestamp("fecha_deshabilitacion"),

  createdAt: timestamp("created_at").defaultNow(),

  updatedAt: timestamp("updated_at").defaultNow(),
});
export type User =
  typeof users.$inferSelect;