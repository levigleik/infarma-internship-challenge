-- busca só saídas, da maior pra menor
SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;
