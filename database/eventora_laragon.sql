-- EVENTORA Phase 1 database for Laragon MySQL/MariaDB
-- Import this file in HeidiSQL or phpMyAdmin.

CREATE DATABASE IF NOT EXISTS `eventora`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE `eventora`;

CREATE TABLE IF NOT EXISTS `companies` (
  `id` CHAR(36) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `address` VARCHAR(255) NULL,
  `city` VARCHAR(100) NULL,
  `phone` VARCHAR(40) NULL,
  `email` VARCHAR(160) NULL,
  `logo_url` VARCHAR(500) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `roles` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(80) NOT NULL,
  `description` VARCHAR(255) NULL,
  PRIMARY KEY (`id`), UNIQUE KEY `uq_roles_name` (`name`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `permissions` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `description` VARCHAR(255) NULL,
  PRIMARY KEY (`id`), UNIQUE KEY `uq_permissions_name` (`name`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `role_permissions` (
  `role_id` INT UNSIGNED NOT NULL,
  `permission_id` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`role_id`, `permission_id`),
  CONSTRAINT `fk_rp_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rp_permission` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `users` (
  `id` CHAR(36) NOT NULL,
  `company_id` CHAR(36) NOT NULL,
  `full_name` VARCHAR(160) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `role` VARCHAR(80) NOT NULL,
  `department` VARCHAR(100) NULL,
  `phone` VARCHAR(40) NULL,
  `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`), UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_company` (`company_id`),
  CONSTRAINT `fk_users_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `clients` (
  `id` CHAR(36) NOT NULL,
  `company_id` CHAR(36) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `organization` VARCHAR(160) NULL,
  `email` VARCHAR(160) NULL,
  `phone` VARCHAR(40) NULL,
  `type` ENUM('school','university','corporate','government','other') NOT NULL DEFAULT 'other',
  `city` VARCHAR(100) NULL,
  `address` VARCHAR(255) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`), KEY `idx_clients_company` (`company_id`),
  CONSTRAINT `fk_clients_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `leads` (
  `id` CHAR(36) NOT NULL,
  `company_id` CHAR(36) NOT NULL,
  `client_id` CHAR(36) NULL,
  `title` VARCHAR(200) NOT NULL,
  `event_type` VARCHAR(120) NULL,
  `estimated_budget` DECIMAL(15,2) NOT NULL DEFAULT 0,
  `stage` ENUM('new_inquiry','contacted','meeting','proposal_sent','negotiation','won','lost') NOT NULL DEFAULT 'new_inquiry',
  `assigned_to` CHAR(36) NULL,
  `next_follow_up` DATE NULL,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`), KEY `idx_leads_company` (`company_id`), KEY `idx_leads_client` (`client_id`),
  CONSTRAINT `fk_leads_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_leads_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_leads_assignee` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `projects` (
  `id` CHAR(36) NOT NULL,
  `company_id` CHAR(36) NOT NULL,
  `code` VARCHAR(50) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `client_id` CHAR(36) NULL,
  `category` VARCHAR(120) NULL,
  `location` VARCHAR(200) NULL,
  `start_date` DATE NULL,
  `end_date` DATE NULL,
  `project_manager_id` CHAR(36) NULL,
  `budget` DECIMAL(15,2) NOT NULL DEFAULT 0,
  `expected_participants` INT UNSIGNED NOT NULL DEFAULT 0,
  `status` ENUM('planning','proposal','approved','preparation','production','event_day','completed','archived') NOT NULL DEFAULT 'planning',
  `progress` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`), UNIQUE KEY `uq_projects_code` (`code`), KEY `idx_projects_company` (`company_id`),
  CONSTRAINT `fk_projects_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_projects_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_projects_manager` FOREIGN KEY (`project_manager_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `chk_projects_progress` CHECK (`progress` <= 100)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `tasks` (
  `id` CHAR(36) NOT NULL,
  `project_id` CHAR(36) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT NULL,
  `status` ENUM('todo','in_progress','review','done') NOT NULL DEFAULT 'todo',
  `assignee_id` CHAR(36) NULL,
  `due_date` DATE NULL,
  `priority` ENUM('low','medium','high','critical') NOT NULL DEFAULT 'medium',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`), KEY `idx_tasks_project` (`project_id`),
  CONSTRAINT `fk_tasks_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tasks_assignee` FOREIGN KEY (`assignee_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB;

INSERT IGNORE INTO `companies` (`id`, `name`, `city`, `email`) VALUES
('co1', 'EVENTORA Indonesia', 'Jakarta', 'hello@eventora.id');

INSERT IGNORE INTO `roles` (`name`, `description`) VALUES
('company_director', 'Company director'), ('project_manager', 'Project manager'),
('finance_manager', 'Finance manager'), ('event_coordinator', 'Event coordinator'),
('design_team', 'Design team');

INSERT IGNORE INTO `users` (`id`, `company_id`, `full_name`, `email`, `role`, `department`) VALUES
('u1', 'co1', 'Ahmad Rizki', 'ahmad.rizki@eventora.id', 'company_director', 'Executive'),
('u2', 'co1', 'Siti Nurhaliza', 'siti@eventora.id', 'project_manager', 'Event'),
('u3', 'co1', 'Budi Santoso', 'budi@eventora.id', 'finance_manager', 'Finance'),
('u4', 'co1', 'Dewi Lestari', 'dewi@eventora.id', 'event_coordinator', 'Event'),
('u5', 'co1', 'Raka Pratama', 'raka@eventora.id', 'design_team', 'Design');

INSERT IGNORE INTO `clients` (`id`, `company_id`, `name`, `organization`, `email`, `phone`, `type`, `city`) VALUES
('c1', 'co1', 'SMA Negeri 1 Jakarta', 'SMA Negeri 1 Jakarta', 'osn@sman1jkt.sch.id', '021-1234567', 'school', 'Jakarta'),
('c2', 'co1', 'Universitas Indonesia', 'UI', 'events@ui.ac.id', '021-7867222', 'university', 'Depok'),
('c3', 'co1', 'Dinas Pendidikan DKI', 'Disdik DKI', 'olimpiade@disdik.jakarta.go.id', '021-3456789', 'government', 'Jakarta'),
('c4', 'co1', 'PT EduTech Indonesia', 'EduTech', 'hello@edutech.id', '021-5551234', 'corporate', 'Bandung');

INSERT IGNORE INTO `leads` (`id`, `company_id`, `client_id`, `title`, `event_type`, `estimated_budget`, `stage`, `assigned_to`, `created_at`, `next_follow_up`) VALUES
('l1', 'co1', 'c1', 'OSN SMA 2026 Regional Jakarta', 'Science Olympiad', 450000000, 'proposal_sent', 'u2', '2026-11-15', '2026-12-28'),
('l2', 'co1', 'c2', 'UI Science Fair & Competition', 'Academic Competition', 850000000, 'meeting', 'u1', '2026-12-01', '2026-12-30'),
('l3', 'co1', 'c3', 'Festival Sains Jakarta 2026', 'Exhibition + Competition', 1200000000, 'negotiation', 'u1', '2026-10-20', NULL),
('l4', 'co1', 'c4', 'National STEM Workshop Series', 'Seminar & Workshop', 320000000, 'new_inquiry', 'u4', '2026-12-20', NULL),
('l5', 'co1', 'c1', 'Annual Science Expo', 'Exhibition', 180000000, 'won', 'u2', '2026-09-10', NULL);

INSERT IGNORE INTO `projects` (`id`, `company_id`, `code`, `name`, `client_id`, `category`, `location`, `start_date`, `end_date`, `project_manager_id`, `budget`, `expected_participants`, `status`, `progress`) VALUES
('p1', 'co1', 'EVT-2026-001', 'OSN SMA Tingkat Nasional 2026', 'c3', 'Science Olympiad', 'Jakarta Convention Center', '2026-08-01', '2026-08-10', 'u2', 2500000000, 2400, 'preparation', 45),
('p2', 'co1', 'EVT-2026-002', 'UI Science Fair 2026', 'c2', 'Academic Competition', 'UI Depok', '2026-07-15', '2026-07-18', 'u4', 850000000, 1200, 'approved', 25),
('p3', 'co1', 'EVT-2025-018', 'Festival Sains Nasional', 'c3', 'Exhibition', 'ICE BSD', '2025-11-01', '2025-11-05', 'u1', 1800000000, 5000, 'completed', 100);

INSERT IGNORE INTO `tasks` (`id`, `project_id`, `title`, `status`, `assignee_id`, `due_date`, `priority`) VALUES
('t1', 'p1', 'Finalize venue layout', 'in_progress', 'u5', '2026-12-30', 'high'),
('t2', 'p1', 'Confirm participant registration system', 'todo', 'u4', '2027-01-15', 'critical'),
('t3', 'p1', 'Vendor quotation comparison - Tents', 'review', 'u2', '2026-12-28', 'high'),
('t4', 'p2', 'Design booth layout', 'todo', 'u5', '2027-01-10', 'medium'),
('t5', 'p1', 'Budget approval from finance', 'done', 'u3', '2026-12-20', 'high');

