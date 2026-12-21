
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Methode nicht erlaubt.");
  }

  const { name, email, message } = req.body || {};

  if (
    !name?.trim() ||
    !email?.trim() ||
    !message?.trim()
  ) {
    return res.status(400).send("Bitte alle Felder ausfüllen.");
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).send("E-Mail-Versand ist noch nicht eingerichtet.");
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Social Media Links <onboarding@resend.dev>",
        to: ["tay_rowdy0905@icloud.com"],
        reply_to: email.trim(),
        subject: `Neue Nachricht von ${name.trim()}`,
        text: `Name: ${name.trim()}\nE-Mail: ${email.trim()}\n\nNachricht:\n${message.trim()}`
      })
    });

    if (!response.ok) {
      return res.status(502).send("Die Nachricht konnte nicht versendet werden.");
    }

    return res.status(200).send("Deine Nachricht wurde erfolgreich gesendet!");
  } catch {
    return res.status(500).send("Beim Versand ist ein Fehler aufgetreten.");
  }
}
