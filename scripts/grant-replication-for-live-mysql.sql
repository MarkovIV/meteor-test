-- Run as MySQL root (same machine as the server).
-- Replace `meteor` with MYSQL_USER from your .env if different.
-- Fixes ZongJi / LiveMysql: SHOW BINARY LOGS needs REPLICATION CLIENT.

GRANT REPLICATION SLAVE, REPLICATION CLIENT ON *.* TO 'meteor'@'%';
FLUSH PRIVILEGES;
