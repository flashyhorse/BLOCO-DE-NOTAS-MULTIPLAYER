<?php
$db_senha = getenv('DB_PASS');

$config = [
    'app_nome' => 'Bloco de Notas Compartilhado',

    'debug' => true,

    // Conexão com o MySQL
    'db' => [
        'host'    => getenv('DB_HOST') ?: '127.0.0.1',   // 127.0.0.1 força TCP
        'porta'   => getenv('DB_PORT') ?: '3306',
        'nome'    => getenv('DB_NAME') ?: 'bloco_notas',
        'usuario' => getenv('DB_USER') ?: 'root',
        'senha'   => $db_senha === false ? '' : $db_senha,
    ],

    // RN-09: tamanho mínimo da senha
    'senha_minima' => 8,

    // RN-10: após N senhas erradas seguidas, bloqueia por X minutos
    'login_max_tentativas'   => 5,
    'login_bloqueio_minutos' => 15,
];

// Sobrescritas locais/de produção
$local = __DIR__ . '/config.local.php';
if (is_file($local)) {
    $config = array_replace_recursive($config, require $local);
}

return $config;
