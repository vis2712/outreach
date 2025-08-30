require("dotenv").config();
const { Client } = require("pg");
const nodemailer = require("nodemailer");
const { getRandomTemplate } = require("./templates");

// Database client
const db = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: { rejectUnauthorized: false },
});

(async () => {
  await db.connect(); // connect ONCE
})();

// Multiple Gmail accounts
const mailAccounts = [
  { user: process.env.Gmail_1, pass: process.env.Gmail_1_Password },
  { user: process.env.Gmail_2, pass: process.env.Gmail_2_Password },
  { user: process.env.Gmail_3, pass: process.env.Gmail_3_Password },
  { user: process.env.Gmail_4, pass: process.env.Gmail_4_Password },
];

// Helper: Pick random account
function getRandomAccount() {
  return mailAccounts[Math.floor(Math.random() * mailAccounts.length)];
}

async function runMailer() {
  try {
    // pick a pending prospect
    const res = await db.query(
      "SELECT * FROM outreach WHERE status='pending' LIMIT 1"
    );

    if (res.rows.length === 0) {
      console.log("No pending prospects found.");
      return;
    }

    const prospect = res.rows[0];
    console.log("Picked prospect:", prospect);

    // pick random email account
    const account = getRandomAccount();
    console.log("Using account:", account.user);

    const transporter = nodemailer.createTransport({
      service: process.env.NODE_MAILER_SERVICE,
      auth: {
        user: account.user,
        pass: account.pass,
      },
    });

    // pick random subject & body
    const { subject, body } = getRandomTemplate();
    const personalizedBody = body.replace("{{name}}", prospect.name || "there");

    // send mail
    await transporter.sendMail({
      from: `"Vishal | Backend Engineer" <${account.user}>`,
      to: prospect.email,
      subject,
      text: personalizedBody,
    });

    // update status
    await db.query("UPDATE outreach SET status='sent' WHERE id=$1", [
      prospect.id,
    ]);
    console.log("✅ Updated status for id:", prospect.id);
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

// Sequential loop (avoids overlap)
async function startMailer() {
  while (true) {
    await runMailer();
    await new Promise((resolve) => setTimeout(resolve, 10 * 1000)); // wait 10s
  }
}

startMailer();
