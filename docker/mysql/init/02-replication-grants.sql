-- LiveMysql / ZongJi needs REPLICATION CLIENT (SHOW BINARY LOGS).
-- User must match MYSQL_USER in .env (see .env.example default).
-- https://github.com/vlasky/mysql-live-select#installation

GRANT REPLICATION SLAVE, REPLICATION CLIENT ON *.* TO 'meteor'@'%';
FLUSH PRIVILEGES;
