CREATE TABLE `orders` (
	`id` text PRIMARY KEY NOT NULL,
	`full_name` text NOT NULL,
	`phone_number` text NOT NULL,
	`delivery_address` text NOT NULL,
	`email` text NOT NULL,
	`items` text NOT NULL,
	`total_amount` real NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`created_at` integer DEFAULT '"2026-12-04T15:33:47.505Z"' NOT NULL,
	`updated_at` integer DEFAULT '"2026-12-04T15:33:47.505Z"' NOT NULL
);
--> statement-breakpoint
CREATE INDEX `orders_status_idx` ON `orders` (`status`);--> statement-breakpoint
CREATE INDEX `orders_email_idx` ON `orders` (`email`);--> statement-breakpoint
CREATE INDEX `orders_created_at_idx` ON `orders` (`created_at`);--> statement-breakpoint
CREATE TABLE `products` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`description` text DEFAULT '',
	`price` real NOT NULL,
	`compare_at_price` real,
	`image` text DEFAULT '',
	`category` text DEFAULT '',
	`stock_quantity` integer DEFAULT 0 NOT NULL,
	`is_on_sale` integer DEFAULT false,
	`status` text DEFAULT 'in-stock' NOT NULL,
	`rating` real DEFAULT 0,
	`reviews` integer DEFAULT 0,
	`created_at` integer DEFAULT '"2026-12-04T15:33:47.504Z"' NOT NULL,
	`updated_at` integer DEFAULT '"2026-12-04T15:33:47.504Z"' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `products_slug_unique` ON `products` (`slug`);--> statement-breakpoint
CREATE INDEX `products_slug_idx` ON `products` (`slug`);--> statement-breakpoint
CREATE INDEX `products_category_idx` ON `products` (`category`);--> statement-breakpoint
CREATE INDEX `products_status_idx` ON `products` (`status`);--> statement-breakpoint
CREATE TABLE `site_settings` (
	`id` text PRIMARY KEY DEFAULT 'singleton' NOT NULL,
	`whatsapp_number` text DEFAULT '+92 371 1327029',
	`whatsapp_message` text DEFAULT 'Hi Herbbo! I would like to ask about your products, availability, and delivery across Pakistan.',
	`instagram_url` text DEFAULT '',
	`tiktok_url` text DEFAULT '',
	`updated_at` integer DEFAULT '"2026-12-04T15:33:47.505Z"' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'customer' NOT NULL,
	`created_at` integer DEFAULT '"2026-12-04T15:33:47.503Z"' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_email_idx` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_role_idx` ON `users` (`role`);