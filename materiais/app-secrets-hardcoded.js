// Missão: Remova os secrets hardcoded abaixo para variáveis de ambiente (.env + .env.example)!
const DB_PASSWORD = process.env.DB_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const STRIPE_API_KEY = process.env.STRIPE_KEY;

console.log("Conectando com senha:", DB_PASSWORD);
