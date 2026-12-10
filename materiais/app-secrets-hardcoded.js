// Missão: Remova os secrets hardcoded abaixo para variáveis de ambiente (.env + .env.example)!
const DB_PASSWORD = "SenhaSuperSecretaDoBanco2026!";
const JWT_SECRET = "chave-jwt-hardcoded-nunca-faca-isso";
const STRIPE_API_KEY = "sk_live_FAKE_1234567890abcdef";

console.log("Conectando com senha:", DB_PASSWORD);
