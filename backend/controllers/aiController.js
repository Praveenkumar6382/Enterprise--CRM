const { chatWithGemini } = require("../services/geminiService");
const Lead = require("../models/Lead");

// ==========================================
// General AI Chat
// POST /api/ai/chat
// ==========================================
exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const reply = await chatWithGemini(message);

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("AI Chat Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Lead Summary
// POST /api/ai/lead-summary/:leadId
// ==========================================
exports.leadSummary = async (req, res) => {
  try {
    const { leadId } = req.params;

    const lead = await Lead.findOne({
      _id: leadId,
      tenantId: req.user.tenantId,
    }).populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const prompt = `
You are an AI CRM assistant.

Analyze the following CRM lead and provide a short professional summary.

Lead Information:
Name: ${lead.name}
Email: ${lead.email || "Not provided"}
Phone: ${lead.phone || "Not provided"}
Status: ${lead.status}
Assigned To: ${lead.assignedTo?.name || "Not assigned"}
Created At: ${lead.createdAt}

Give the response in this format:

Lead Summary:
- Brief summary

Current Status:
- Explain the current status

Recommended Action:
- Give the next best sales action

Keep the response concise and useful for a sales team.
`;

    const reply = await chatWithGemini(prompt);

    res.status(200).json({
      success: true,
      lead: {
        id: lead._id,
        name: lead.name,
        status: lead.status,
      },
      reply,
    });
  } catch (error) {
    console.error("Lead Summary Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Generate Follow-up Email
// POST /api/ai/follow-up-email/:leadId
// ==========================================
exports.followUpEmail = async (req, res) => {
  try {
    const { leadId } = req.params;

    const lead = await Lead.findOne({
      _id: leadId,
      tenantId: req.user.tenantId,
    }).populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const prompt = `
You are an expert sales assistant.

Generate a professional follow-up email for this CRM lead.

Lead Name: ${lead.name}
Lead Email: ${lead.email || "Not provided"}
Lead Status: ${lead.status}
Assigned Salesperson: ${lead.assignedTo?.name || "Sales Team"}

Requirements:
- Create a professional subject
- Personalize the email using the lead name
- Mention the current sales stage
- Keep the email short
- Use a friendly and professional tone
- Include a clear call-to-action
- Do not use placeholders like [Name]

Return only:

Subject:
Email:
`;

    const reply = await chatWithGemini(prompt);

    res.status(200).json({
      success: true,
      lead: {
        id: lead._id,
        name: lead.name,
        status: lead.status,
        email: lead.email,
      },
      reply,
    });
  } catch (error) {
    console.error("Follow-up Email Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Generate WhatsApp Message
// POST /api/ai/whatsapp/:leadId
// ==========================================
exports.whatsappMessage = async (req, res) => {
  try {
    const { leadId } = req.params;

    const lead = await Lead.findOne({
      _id: leadId,
      tenantId: req.user.tenantId,
    }).populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const prompt = `
You are an expert CRM sales assistant.

Generate a professional WhatsApp follow-up message for this lead.

Lead Name: ${lead.name}
Lead Status: ${lead.status}
Lead Email: ${lead.email || "Not provided"}
Lead Phone: ${lead.phone || "Not provided"}
Salesperson: ${lead.assignedTo?.name || "Sales Team"}

Requirements:
- Keep it short and natural
- Suitable for WhatsApp
- Friendly but professional
- Mention the current sales stage naturally
- Include a clear call-to-action
- Do not use placeholders
- Do not include a subject
- Do not use markdown
- Return only the WhatsApp message
`;

    const reply = await chatWithGemini(prompt);

    res.status(200).json({
      success: true,
      lead: {
        id: lead._id,
        name: lead.name,
        status: lead.status,
        phone: lead.phone,
      },
      reply,
    });
  } catch (error) {
    console.error("WhatsApp AI Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};