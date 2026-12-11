CREATE TABLE `site_settings` (
	`id` text PRIMARY KEY NOT NULL,
	`phone_display` text NOT NULL,
	`whatsapp_number` text NOT NULL,
	`whatsapp_message` text NOT NULL,
	`calendly_url` text NOT NULL,
	`booking_note` text NOT NULL,
	`response_time` text NOT NULL,
	`studio_email` text NOT NULL,
	`hero_primary_cta_label` text NOT NULL,
	`hero_primary_cta_href` text NOT NULL,
	`hero_secondary_cta_label` text NOT NULL,
	`hero_secondary_cta_href` text NOT NULL,
	`facebook_url` text NOT NULL,
	`linkedin_url` text NOT NULL,
	`instagram_url` text NOT NULL,
	`github_url` text NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `site_settings` (
	`id`,
	`phone_display`,
	`whatsapp_number`,
	`whatsapp_message`,
	`calendly_url`,
	`booking_note`,
	`response_time`,
	`studio_email`,
	`hero_primary_cta_label`,
	`hero_primary_cta_href`,
	`hero_secondary_cta_label`,
	`hero_secondary_cta_href`,
	`facebook_url`,
	`linkedin_url`,
	`instagram_url`,
	`github_url`,
	`updated_at`
)
VALUES (
	'default',
	'01319101179',
	'+8801319101179',
	'Hi ZentoNest, I''d like to discuss a software project.',
	'',
	'Pick a convenient 20-minute slot to discuss your product goals, timeline, and budget.',
	'Replies within 2 hours (Sun–Thu, 10 AM–8 PM BST)',
	'hello@zentonest.com',
	'Start a project',
	'/contact',
	'Explore case studies',
	'/case-studies',
	'https://www.facebook.com/zentonest',
	'https://www.linkedin.com/company/zentonest/',
	'https://www.instagram.com/zentonest/',
	'https://github.com/mdrakibali/zentonest-web',
	0
)
ON CONFLICT (`id`) DO NOTHING;
