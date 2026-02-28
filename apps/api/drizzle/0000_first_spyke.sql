CREATE TABLE `notes` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`note` varchar(255) NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `notes_id` PRIMARY KEY(`id`)
);
