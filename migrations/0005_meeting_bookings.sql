CREATE TABLE `meeting_bookings` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text NOT NULL,
	`meeting_date` text NOT NULL,
	`meeting_time` text NOT NULL,
	`timezone` text NOT NULL,
	`topic` text NOT NULL,
	`status` text DEFAULT 'scheduled' NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `bookings_date_idx` ON `meeting_bookings` (`meeting_date`,`meeting_time`);--> statement-breakpoint
CREATE INDEX `bookings_created_idx` ON `meeting_bookings` (`created_at`,`id`);--> statement-breakpoint
CREATE UNIQUE INDEX `meeting_bookings_active_slot_idx` ON `meeting_bookings` (`meeting_date`,`meeting_time`) WHERE `status` != 'cancelled';