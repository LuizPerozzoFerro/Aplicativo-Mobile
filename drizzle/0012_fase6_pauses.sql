CREATE TABLE `compulsion_pauses` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`compulsion_id` integer NOT NULL,
	`start_day_key` text NOT NULL,
	`end_day_key` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`compulsion_id`) REFERENCES `user_compulsions`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "compulsion_pauses_start_valid" CHECK(`start_day_key` glob '[0-9][0-9][0-9][0-9]-[0-1][0-9]-[0-3][0-9]'),
	CONSTRAINT "compulsion_pauses_end_valid" CHECK(`end_day_key` is null or `end_day_key` glob '[0-9][0-9][0-9][0-9]-[0-1][0-9]-[0-3][0-9]')
);
--> statement-breakpoint
CREATE UNIQUE INDEX `compulsion_pauses_open_unique` ON `compulsion_pauses` (`compulsion_id`) WHERE `end_day_key` is null;--> statement-breakpoint
ALTER TABLE `settings` ADD `premium_last_seen_at` integer;