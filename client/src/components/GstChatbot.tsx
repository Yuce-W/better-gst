import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useLocation } from "wouter";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
  action?: { label: string; href: string };
};

const suggestions = ["How do I register with GST?", "How can I create a challan?", "How do I track a payment?"];
const gstTopics = [
  "gst", "goods and services", "tax", "gstin", "registration", "return", "gstr", "challan",
  "payment", "refund", "invoice", "e-way", "eway", "input tax", "itc", "notice", "appeal",
  "portal", "taxpayer", "filing", "compliance", "hsn", "sac", "turnover", "late fee", "interest",
  "help", "service", "grievance", "login", "registration", "faq", "where", "portal", "guide", "manual",
];

const pageLinks = [
  { terms: ["user guide", "user guides", "manual", "manuals"], label: "Open User Guides", href: "/services/downloads/guides", description: "User Guides are in Downloads > User Guides." },
  { terms: ["offline utility", "offline utilities"], label: "Open Offline Utilities", href: "/services/downloads/offline_utilities", description: "Offline Utilities are in Downloads." },
  { terms: ["form", "forms"], label: "Open Forms", href: "/services/downloads/forms", description: "GST Forms are in Downloads > Forms." },
  { terms: ["system requirement", "browser requirement"], label: "Open System Requirements", href: "/services/downloads/system_requirements", description: "System Requirements are in Downloads." },
  { terms: ["knowledge portal"], label: "Open Knowledge Portal", href: "/services/help/knowledge", description: "The GST Knowledge Portal is in Help and Taxpayer Facilities." },
  { terms: ["gst media", "videos", "video"], label: "Open GST Media", href: "/services/help/media", description: "GST Media is in Help and Taxpayer Facilities." },
  { terms: ["grievance", "nodal officer"], label: "Open Grievance Help", href: "/services/help/grievance", description: "Grievance support is in Help and Taxpayer Facilities." },
  { terms: ["due date", "due dates"], label: "Open Due Date Updates", href: "/services/news/duedates", description: "Due Date Updates are in News and Updates." },
  { terms: ["news release", "news releases"], label: "Open News Releases", href: "/services/news/news", description: "News Releases are in News and Updates." },
  { terms: ["advisory", "advisories"], label: "Open Advisories", href: "/services/news/advisories", description: "Advisories are in News and Updates." },
  { terms: ["circular", "circulars"], label: "Open Circulars", href: "/services/gstlaw/circulars", description: "Circulars are in the GST Law section." },
  { terms: ["notification", "notifications"], label: "Open Notifications", href: "/services/gstlaw/notifications", description: "Notifications are in the GST Law section." },
  { terms: ["gst act", "gst acts", "gst law"], label: "Open GST Law", href: "/services/gstlaw/gstlawlist", description: "GST law resources are in the GST Law section." },
  { terms: ["search taxpayer", "taxpayer search"], label: "Search Taxpayer", href: "/services/searchIRN", description: "Search Taxpayer is available from the portal navigation." },
  { terms: ["e-invoice", "e invoice", "irn"], label: "Open e-Invoice Search", href: "/services/searchIRN", description: "e-Invoice and IRN search is available from Search Taxpayer." },
];

function getReply(message: string) {
  const normalized = message.toLowerCase();

  if (!gstTopics.some((topic) => normalized.includes(topic))) {
    return { text: "I am limited to GST and GST Portal topics. Please ask about registration, returns, payments, challans, refunds, invoices, or using a portal service." };
  }

  if (normalized.includes("faq") || normalized.includes("frequently asked")) {
    return { text: "FAQs are available in Help and Taxpayer Facilities. Open the help centre to browse common GST questions and guidance.", action: { label: "Open FAQs", href: "/services/help/faqs" } };
  }

  const pageLink = pageLinks.find((page) => page.terms.some((term) => normalized.includes(term)));
  if (pageLink) {
    return { text: pageLink.description, action: { label: pageLink.label, href: pageLink.href } };
  }

  if (normalized.includes("register") || normalized.includes("registration")) {
    return { text: "To register, open Services > Registration and choose New Registration. Keep your PAN, mobile number, email, and business details ready.", action: { label: "Open Registration", href: "/services/quicklinks/registration" } };
  }
  if (normalized.includes("challan") || normalized.includes("payment")) {
    return { text: "For a challan, open Services > Payments > Create Challan. Enter your GSTIN or other ID, complete the captcha, and select Proceed.", action: { label: "Open Payments", href: "/services/quicklinks/payments" } };
  }
  if (normalized.includes("track") || normalized.includes("status")) {
    return { text: "You can check a payment under Services > Payments > Track Payment Status using the reference details from your transaction.", action: { label: "Track Payment", href: "/services/quicklinks/payments/track" } };
  }
  if (normalized.includes("return") || normalized.includes("gstr")) {
    return { text: "GST returns are filed from the relevant return service after signing in. Keep your sales, purchase, and tax details ready before you begin.", action: { label: "Open Services", href: "/services/quicklinks/services" } };
  }
  if (normalized.includes("refund")) {
    return { text: "For refund guidance, open Help and Taxpayer Facilities. The portal can guide you through the applicable refund process and required documents.", action: { label: "Open Help Centre", href: "/services/HelpandTaxpayer/HelpandTaxpayerfacilities" } };
  }

  return { text: "I can help with GST registration, challans, payments, returns, refunds, FAQs, and portal navigation. Ask where something is and I will point you to the relevant section." };
}

export default function GstChatbot() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hello. I am the GST Portal Assistant. How can I help you today?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = (event: FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const reply = getReply(text);
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", text },
      { id: Date.now() + 1, role: "assistant", ...reply },
    ]);
    setInput("");
  };

  const askSuggestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="gst-chatbot">
      {open && (
        <section className="gst-chat-window" aria-label="GST Portal Assistant">
          <div className="gst-chat-header">
            <div className="gst-chat-title">
              <span className="gst-chat-avatar"><Bot size={18} /></span>
              <div><strong>GST Portal Assistant</strong><small>Quick guidance for common tasks</small></div>
            </div>
            <button type="button" className="gst-chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="gst-chat-messages" aria-live="polite">
            {messages.map((message) => (
              <div className={`gst-chat-message ${message.role}`} key={message.id}>
                <span>{message.text}</span>
                {message.action && <button type="button" className="gst-chat-action" onClick={() => { setLocation(message.action!.href); setOpen(false); }}>{message.action.label}</button>}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="gst-chat-suggestions">
              {suggestions.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => askSuggestion(suggestion)}>{suggestion}</button>
              ))}
            </div>
          )}

          <form className="gst-chat-form" onSubmit={sendMessage}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about GST services..." aria-label="Ask the GST assistant" />
            <button type="submit" aria-label="Send message" disabled={!input.trim()}><Send size={16} /></button>
          </form>
          <p className="gst-chat-disclaimer">Informational guidance only. Sign in to complete portal services.</p>
        </section>
      )}

      {!open && (
        <button type="button" className="gst-chat-trigger" onClick={() => setOpen(true)} aria-label="Open GST assistant" aria-expanded={false}>
          <MessageCircle size={23} />
          <span>Ask GST</span>
        </button>
      )}
    </div>
  );
}
