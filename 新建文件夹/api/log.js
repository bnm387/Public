export default async function handler(req, res) {
    const WEBHOOK_URL = process.env.DISCORD_URL;

    if (req.method === 'POST') {
        try {
            // 基础安全检查：确保不是恶意空请求
            if (!req.body || (!req.body.content && !req.body.embeds)) {
                return res.status(400).json({ error: "No Data" });
            }

            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(req.body)
            });

            return res.status(200).json({ success: true });
        } catch (err) {
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
    return res.status(405).json({ error: "Method Not Allowed" });
}
