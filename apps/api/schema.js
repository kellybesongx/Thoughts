const { mysqlTable, serial, varchar, text, timestamp } = require("drizzle-orm/mysql-core");

const notes = mysqlTable("notes", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 255 }).notNull(),

  content: text("content").notNull(),

  createdAt: timestamp("created_at").defaultNow(),
});

module.exports = { notes };
