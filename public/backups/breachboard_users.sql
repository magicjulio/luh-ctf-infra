-- BreachBoard forum — database backup
-- host: db01.breachboard.internal    db: breachboard
-- generated automatically by nightly-cron (mysqldump)
-- NOTE: rotate credentials before relaunch. passwords are digested, not stored in clear.

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(64) NOT NULL,
  `email` varchar(128) NOT NULL,
  `password` char(40) NOT NULL,
  `role` varchar(32) NOT NULL DEFAULT 'user',
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

LOCK TABLES `users` WRITE;
INSERT INTO `users` (`id`,`username`,`email`,`password`,`role`,`created_at`) VALUES
  (1, 'admin', 'admin@breachboard.io', 'e68e11be8b70e435c65aef8ba9798ff7775c361e', 'admin', '2024-03-11 01:14:22'),
  (2, 'j.miller', 'jmiller@breachboard.io', 'ee8d8728f435fd550f83852aabab5234ce1da528', 'user', '2024-03-12 02:14:22'),
  (3, 's.keller', 'skeller@breachboard.io', '8d6e34f987851aa599257d3831a1af040886842f', 'user', '2024-03-13 03:14:22'),
  (4, 't.okonkwo', 'tokonkwo@breachboard.io', '5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8', 'moderator', '2024-03-14 04:14:22'),
  (5, 'l.schmidt', 'lschmidt@breachboard.io', '775bb961b81da1ca49217a48e533c832c337154a', 'user', '2024-03-15 05:14:22');
UNLOCK TABLES;
