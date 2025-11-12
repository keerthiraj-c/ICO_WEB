-- MySQL dump 10.13  Distrib 9.3.0, for macos15.2 (arm64)
--
-- Host: localhost    Database: people_ico
-- ------------------------------------------------------
-- Server version	9.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ico_purchases`
--

DROP TABLE IF EXISTS `ico_purchases`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ico_purchases` (
  `id` int NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `crypto_value` varchar(100) NOT NULL,
  `payment_type` varchar(100) DEFAULT NULL,
  `ptc_tokens` varchar(100) NOT NULL,
  `trans_hash` varchar(255) NOT NULL,
  `usd_value_of_crypto` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `sale_type` varchar(100) NOT NULL,
  `status` varchar(100) DEFAULT 'pending',
  `referrer_bonus` varchar(100) DEFAULT '0.00',
  `referrer_address` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `trans_hash` (`trans_hash`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ico_purchases`
--

LOCK TABLES `ico_purchases` WRITE;
/*!40000 ALTER TABLE `ico_purchases` DISABLE KEYS */;
INSERT INTO `ico_purchases` VALUES (1,'0x2818bA353dFF5CB15310b438f122110d41D7b995','10','USDT','40.00','0xf15d3c87a41cc4fe8030b150e32cc8714d8f003a10af1024ac5e4394507ffa63','160','2025-07-15 08:55:29','presale','success',NULL,NULL),(2,'0x2818bA353dFF5CB15310b438f122110d41D7b995','20','USDT','40.00','0xad7f8787fa9abcb64186719d8eab1985478ef255da3d6296b9113017363e1af0','160','2025-07-15 09:02:39','presale','success',NULL,NULL),(3,'0x2818bA353dFF5CB15310b438f122110d41D7b995','0.001','ETH','5.95','0xc09e550c0f222ab124b627ca41516b7a4b6e14ed831187e29c82e9f765dc4cfb','2.975','2025-07-15 09:04:37','presale','success',NULL,NULL),(4,'0x2818bA353dFF5CB15310b438f122110d41D7b995','12','USDT','24.00','0x12ed8ead20dc49dbba2efaac935d8b9c1f8db38ff4380e8b4bf9454c9cf5158d','12','2025-07-15 09:15:13','presale','success','2.4','0xf4C85d2294f8Ef3b0297D12cbCa1dDEE134749c8'),(5,'0x2818bA353dFF5CB15310b438f122110d41D7b995','13','USDT','26.00','0x2cb72ccd020580e301f16ab999b23b2085e1cbf3dc2926c1db44986b74f0313d','13','2025-07-15 09:17:02','presale','success','2.6','0xf4C85d2294f8Ef3b0297D12cbCa1dDEE134749c8'),(6,'0x2818bA353dFF5CB15310b438f122110d41D7b995','23','USDT','46.00','0xd0040b11344ee73037a2160abbd6b64999c3b9c503b88cc4f6971b63e79c4fbd','23','2025-07-15 09:25:24','presale','success','4.6','0xf4C85d2294f8Ef3b0297D12cbCa1dDEE134749c8');
/*!40000 ALTER TABLE `ico_purchases` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stakes`
--

DROP TABLE IF EXISTS `stakes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stakes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `plan_id` varchar(255) NOT NULL,
  `wallet_address` varchar(255) NOT NULL,
  `amount` varchar(255) NOT NULL,
  `stake_hash` varchar(255) NOT NULL,
  `rewardfee` varchar(255) NOT NULL,
  `stake_time` varchar(255) NOT NULL,
  `stake_status` enum('PENDING','SUCCESS','CANCELLED','COMPLETED','REQUESTED') NOT NULL DEFAULT 'PENDING',
  `withdraw_hash` varchar(255) DEFAULT NULL,
  `withdraw_status` enum('PENDING','SUCCESS','CANCELLED','COMPLETED','REQUESTED') NOT NULL DEFAULT 'PENDING',
  `valid_till` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT NULL,
  `rewardAmount` varchar(100) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stakes`
--

LOCK TABLES `stakes` WRITE;
/*!40000 ALTER TABLE `stakes` DISABLE KEYS */;
INSERT INTO `stakes` VALUES (1,'3','0x2818bA353dFF5CB15310b438f122110d41D7b995','120','0x6cff9afff2bc8c1801e98519ec426aeb3dd8fbcef54976a51e52500b3713f8b5','17.5','6','SUCCESS','0x1fc5779d9d23339acd3df24ccd81d2a0a3392a255fbb264429d30e777884aee5','SUCCESS','2025-07-17 14:36:50.141','2025-07-17 09:17:26',NULL,'0'),(3,'1','0x2818bA353dFF5CB15310b438f122110d41D7b995','100','0x93ff671c96ed45759989d40ae6c6e71b22622925f9e61252ade5b17ae5e54e53','8','1','SUCCESS','0x654f8f6da3fbe82169eaaf37d9c55ff67a27798c0765496d608287e0c262d685','SUCCESS','2025-07-17 14:53:01.478','2025-07-17 09:24:50',NULL,'8'),(4,'3','0x2818bA353dFF5CB15310b438f122110d41D7b995','146','0x55f0757ac45043308afb6377e019aef232ced05bec8418ca7f83918fb899954b','17.5','6','SUCCESS',NULL,'PENDING','2025-07-17 17:47:38.488','2025-07-17 12:11:38',NULL,'25.549999999999997'),(5,'1','0x2818bA353dFF5CB15310b438f122110d41D7b995','15','0x649c6bd16f1b3b79bdafe23c2d9a72f9302f856eb550419d3dde907285f4467c','8','1','SUCCESS','0x5a7198984772d2b7bad74b5e7adc3450c02341fe46215e275bbf6803a04de456','SUCCESS','2025-07-17 17:54:49.804','2025-07-17 12:25:26',NULL,'1.2');
/*!40000 ALTER TABLE `stakes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `wallet_address` varchar(255) NOT NULL,
  `PTC_REF_ID` varchar(20) NOT NULL,
  `referred_by` varchar(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `referrer_address` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `wallet_address` (`wallet_address`),
  UNIQUE KEY `PTC_REF_ID` (`PTC_REF_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'0x2818bA353dFF5CB15310b438f122110d41D7b995','REFKDONwDSQPPJH','REFKDOhxDWRG856','2025-07-15 08:54:33','2025-07-15 09:11:12','0xf4C85d2294f8Ef3b0297D12cbCa1dDEE134749c8'),(2,'0xf4C85d2294f8Ef3b0297D12cbCa1dDEE134749c8','REFKDOhxDWRG856','ADMIN','2025-07-15 09:09:57','2025-07-15 09:09:57','0x2818bA353dFF5CB15310b438f122110d41D7b995');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-07-17 18:08:36
