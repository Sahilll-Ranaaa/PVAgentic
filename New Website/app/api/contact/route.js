import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, company, interest, message, consent } = data;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, work email, and message are required." },
        { status: 400 }
      );
    }

    // Structured lead payload ready for CRM or Email service
    const leadPayload = {
      name,
      email,
      company: company || "Not specified",
      interest: interest || "General Enquiry",
      message,
      consent: !!consent,
      source: "The PV Hub Website - Business Challenge Enquiry",
      submittedAt: new Date().toISOString(),
    };

    console.log("=== NEW LEAD SUBMISSION ===");
    console.log(JSON.stringify(leadPayload, null, 2));

    // Optional CRM / Webhook forwarding if configured
    const crmWebhookUrl = process.env.CRM_WEBHOOK_URL || process.env.NEXT_PUBLIC_CRM_API;
    if (crmWebhookUrl) {
      try {
        await fetch(crmWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
        });
      } catch (webhookErr) {
        console.error("CRM webhook forward error (non-blocking):", webhookErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been received. Our team will contact you within one business day.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}

