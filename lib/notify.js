// Sends Shrivatsa a WhatsApp/SMS alert when a lead comes in.
// Best effort — a failure here must never lose the lead.

export async function alertOwner(lead) {
  const sid = process.env.TWILIO_SID;
  const token = process.env.TWILIO_TOKEN;
  const from = process.env.TWILIO_FROM; // "whatsapp:+14155238886" or an SMS number
  const to = process.env.OWNER_PHONE; // "whatsapp:+919405661741" or "+919405661741"
  if (!sid || !token || !from || !to) return;

  const body = `New lead — ${lead.name}\n${lead.phone}\nGoal: ${lead.goal}\nPrefers: ${lead.preferred_time}\nFrom: ${lead.source}`;

  try {
    await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ From: from, To: to, Body: body }),
    });
  } catch (err) {
    console.error("lead alert failed", err);
  }
}
