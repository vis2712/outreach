// require("dotenv").config();
const { Client } = require("pg");
const nodemailer = require("nodemailer");

// const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

// DB connection
const db = new Client({
  host: "database-1.csfuauqwwzmo.us-east-1.rds.amazonaws.com",
  port: 5432,
  user: "postgres",
  password: "Houseful3$",
  database: "postgres",
  ssl: { rejectUnauthorized: false }, // RDS usually requires SSL
});

const transporter = nodemailer.createTransport({
  service: "gmail", // or use host, port, secure for custom SMTP
  auth: {
    user: "vishalnsindhi@gmail.com", // your email
    pass: "sseu zawa dofj wybe", // Gmail App Password (not your normal password)
  },
});

// SES client
// const ses = new SESClient({ region: process.env.REGION });

async function main() {
  try {
    await db.connect();
    console.log("db connected succesfully");

    // 1. fetch one row (pending)
    const res = await db.query(
      "SELECT * FROM outreach WHERE status='pending' LIMIT 1"
    );

    if (res.rows.length === 0) {
      console.log("No pending prospects found.");
      return;
    }

    const prospect = res.rows[0];
    console.log("Picked prospect:", prospect);

  let info = await transporter.sendMail({
    from: '"Test Mailer" vishalnsindhi@gmail.com', 
    to: prospect.email,               
    subject: "Hello from Node.js",
    text: "This is a test email sent using Nodemailer!",
  });

    // 3. update status
    await db.query("UPDATE outreach SET status='sent' WHERE id=$1", [
      prospect.id,
    ]);
    console.log("Updated status for id:", prospect.id);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await db.end();
  }
}

main();
