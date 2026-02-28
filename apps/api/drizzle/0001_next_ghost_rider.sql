ALTER TABLE `notes` ADD `title` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `notes` ADD `content` text NOT NULL;--> statement-breakpoint
ALTER TABLE `notes` DROP COLUMN `note`;