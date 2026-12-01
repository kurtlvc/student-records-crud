This folder is a small local development setup that runs PHP 8.3, Apache, MySQL 8 and phpMyAdmin in Docker. You'd start it with docker compose up.

Main files

docker-compose.yml starts three containers:
app (php-app): built from the Dockerfile. It's at http://localhost:8083, and your src folder is mounted live into the web root.

db (mysql-db): MySQL 8.0 with a database called testdb. The users are root/rootpassword and user/pass. You can reach it from your PC on port 3307, and the data is kept in a Docker volume called db_data.

phpmyadmin (pma): a web interface for the database at http://localhost:8081.
Dockerfile builds on the official php:8.3-apache image. It adds the PHP extensions you'd usually need (pdo_mysql, mysqli, gd with JPEG and FreeType, mbstring, bcmath, exif, pcntl), plus Git, Composer, a MySQL client and Apache's mod_rewrite.

src/ (your web files)

index.php shows phpinfo(), so you can check that PHP is working.
mysqli-test.php and pdo-test.php each try to connect to the database, one with MySQLi and one with PDO, and say whether it worked.