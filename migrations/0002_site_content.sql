CREATE TABLE `site_content` (
	`kind` text NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`status` text NOT NULL,
	`position` integer NOT NULL,
	`image_key` text,
	`image_alt` text NOT NULL,
	`image_path` text,
	`revision` text NOT NULL,
	`data` text NOT NULL,
	PRIMARY KEY(`kind`, `slug`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `site_content_image_idx` ON `site_content` (`image_key`);