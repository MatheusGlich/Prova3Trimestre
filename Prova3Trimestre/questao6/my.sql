-- crie um banco chamado oficinas
-- selecione com USE
-- crie uma tabela oficina com:
-- id inteiro chave primária
-- nome com 80 caracteres
-- turno com 20 caracteres
-- inscritos inteiro
-- Insira duas oficinas (Robótica e Python)
-- Faça uma consulta para mostrar tudo
-- E outra consulta com inscitos do maior para o menor


create database oficinas;
use oficinas;

create table oficina (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(80),
	turno VARCHAR(20),
	inscritos INT
);

insert into oficina (nome, turno, inscritos)
values
	('Robótica', 'Manhã', 25),
	('Python', 'Tarde', 18);

select * from oficina;

select * from oficina order by inscritos desc;

