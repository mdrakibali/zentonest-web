CREATE TABLE `admins` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`credential_version` text NOT NULL,
	`reset_token_hash` text,
	`reset_expires_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admins_email_unique` ON `admins` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `admins_reset_token_hash_unique` ON `admins` (`reset_token_hash`);--> statement-breakpoint
ALTER TABLE `admin_sessions` ADD `admin_id` text REFERENCES admins(id) ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE `admin_sessions` ADD `credential_version` text;