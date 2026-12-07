<?php
// Contact form endpoint: POST JSON {firstName, lastName, email, phone, lang, page, website}
// Sends the request to RECIPIENT with PHP mail(). "website" is a honeypot that real users never fill.

const RECIPIENT = 'admin@arendnik.com';
const SENDER = 'forms@arendnik.com';
const RATE_LIMIT = 5;          // requests
const RATE_WINDOW = 600;       // seconds, per IP

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) $data = $_POST;

// Honeypot: pretend success so bots learn nothing.
if (!empty($data['website'])) reply(200, ['ok' => true]);

$clean = static function ($value, int $max): string {
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
};

$firstName = $clean($data['firstName'] ?? '', 100);
$lastName  = $clean($data['lastName'] ?? '', 100);
$email     = $clean($data['email'] ?? '', 200);
$phone     = $clean($data['phone'] ?? '', 40);
$lang      = in_array($data['lang'] ?? '', ['en', 'hy', 'ru'], true) ? $data['lang'] : 'en';
$page      = $clean($data['page'] ?? '', 200);

if ($firstName === '' || $lastName === '' || $phone === ''
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !preg_match('/^[0-9+()\-\s.]{6,40}$/', $phone)) {
    reply(422, ['ok' => false, 'error' => 'invalid']);
}

// Behind Cloudflare the visitor IP is in CF-Connecting-IP.
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/arendnik_contact_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($bucket))),
        static fn ($t) => $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) reply(429, ['ok' => false, 'error' => 'rate']);
$hits[] = $now;
file_put_contents($bucket, implode(',', $hits), LOCK_EX);

$subject = 'Arendnik: new request from ' . $firstName . ' ' . $lastName;
$body = implode("\n", [
    'New request from arendnik.com',
    '',
    'First name: ' . $firstName,
    'Last name:  ' . $lastName,
    'Email:      ' . $email,
    'Phone:      ' . $phone,
    'Language:   ' . $lang,
    'Page:       ' . $page,
    '',
    'Sent: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    'IP:   ' . $ip,
]);
$headers = implode("\r\n", [
    'From: Arendnik <' . SENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$sent = mail(RECIPIENT, $encodedSubject, $body, $headers, '-f' . SENDER);
if (!$sent) reply(500, ['ok' => false, 'error' => 'mail']);

reply(200, ['ok' => true]);
