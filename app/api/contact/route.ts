import { NextRequest, NextResponse } from "next/server";
import { addLead } from "@/lib/leads";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, interest, message } = body;

    // Basic validation
    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    // Save to leads
    addLead({
      type: "contact",
      name,
      phone,
      interest,
      message,
    });

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json(
        { error: "Telegram bot token or chat ID is not configured" },
        { status: 500 }
      );
    }

    // Build a nicely formatted message
    const text = [
      "🚗 *Lion Motors — New Request*",
      "",
      `*👤 Name:*  ${escapeMd(name)}`,
      `*📞 Phone:*  ${escapeMd(phone)}`,
      interest ? `*🎯 Interest:*  ${escapeMd(interest)}` : "",
      message ? `*💬 Message:*  ${escapeMd(message)}` : "",
      "",
      `🕐 _${new Date().toLocaleString("en-GB", { timeZone: "Asia/Tashkent" })}_`,
    ]
      .filter(Boolean)
      .join("\n");

    // Send to Telegram Bot API
    const res = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "MarkdownV2",
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json();
      console.error("Telegram API error:", err);
      return NextResponse.json(
        { error: "Failed to send message to Telegram" },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

/** Escape special characters for Telegram MarkdownV2 */
function escapeMd(text: string): string {
  return text.replace(/([_*\[\]()~`>#+\-=|{}.!\\])/g, "\\$1");
}
