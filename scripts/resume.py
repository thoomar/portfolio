"""Build public/Omar_Thompson_Resume.pdf (one page, US Letter). Keep in step with src/data.ts."""
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.units import inch

INK, MUTED, ACC = HexColor("#16161c"), HexColor("#55555f"), HexColor("#a86d00")
S = lambda name, **kw: ParagraphStyle(name, fontName=kw.pop("f", "Helvetica"), **kw)
name = S("n", f="Helvetica-Bold", fontSize=20, leading=23, textColor=INK)
tag = S("t", fontSize=9.6, leading=12.5, textColor=ACC)
contact = S("c", fontSize=8.8, leading=11.5, textColor=MUTED)
h = S("h", f="Helvetica-Bold", fontSize=9.4, leading=12, textColor=ACC, spaceBefore=7, spaceAfter=2.5)
body = S("b", fontSize=8.9, leading=11.6, textColor=INK)
role = S("r", f="Helvetica-Bold", fontSize=9.4, leading=12, textColor=INK)
date = S("d", fontSize=8.8, leading=12, textColor=MUTED, alignment=2)
org = S("o", fontSize=8.8, leading=11, textColor=MUTED, spaceAfter=1.5)
bul = S("bl", fontSize=8.8, leading=11.3, textColor=INK, leftIndent=10, bulletIndent=1, spaceAfter=0.8)

jobs = [
 ("Lead Software Engineer", "May 2026 – Present", "CallQ · Scottsdale, AZ", [
  "Lead (and only) engineer on <b>Qortex CX</b> (qortexcx.ai), a calling and CRM platform for small, phone-heavy sales teams",
  "Built browser calling on Twilio Voice with power and multi-line dialing, and a Do-Not-Call check that blocks any dial it can't clear",
  "Integrated ElevenLabs AI voice agents that work call lists and hand interested callers to a person",
  "Built a multi-tenant CRM (React, Node.js, PostgreSQL, Redis) with Microsoft Entra ID sign-in, a public API, signed webhooks and an n8n node"]),
 ("Full Stack Engineer", "Jul 2025 – Present", "Republic Financial Services (Solar Exit Partners &amp; Timeshare Help Center) · Scottsdale, AZ", [
  "Built a tiered commission engine (Python/FastAPI + React) that cut pay-period reconciliation from 4–6 hours to under 5 minutes, with a full audit trail",
  "Led a lead management platform integrating the PropertyRadar API, increasing lead data accuracy by 40%",
  "Led a customer portal revamp that reduced support ticket volume by 25%",
  "Built internal platforms for time off, onboarding and sales dashboards on Microsoft Entra ID and Microsoft Graph",
  "Run production on AWS (EC2, Nginx, PM2); administer the company's Entra app registrations and AWS Organization"]),
 ("Supply Chain Manager", "Feb 2025 – Aug 2025", "Amazon · Phoenix, AZ", [
  "Oversaw end-to-end inventory flow and fulfillment for a high-volume distribution network; reduced stockouts by 18%"]),
 ("Transportation Analyst", "Jan 2024 – Jul 2025", "Amazon · Phoenix, AZ", [
  "Analyzed carrier performance across 200+ routes with SQL and Python, lowering cost per package by 8%",
  "Built automated KPI dashboards that replaced 3 hours of weekly manual reporting"]),
 ("PXT Operations Center Lead (HR Assistant III)", "Feb 2022 – Jan 2024", "Amazon · Tempe, AZ", [
  "Primary escalation point for sensitive HR matters for a 1,000+ associate site; cut case resolution time by 30%"]),
 ("PXT Coordinator · Account Health · Seller Support", "Jul 2018 – Feb 2022", "Amazon · Tempe, AZ", [
  "Progressed through three roles spanning HR operations, marketplace integrity and seller support"]),
 ("Customer Development Consultant", "2016 – 2018", "GoDaddy · Tempe, AZ", [
  "Managed 200+ small-business clients; ranked in the top 15% of the team for revenue"]),
]
skills = [
 ("Languages", "TypeScript, JavaScript, Python, SQL, Swift"),
 ("Frontend", "React, Next.js, Vite, Tailwind CSS, SwiftUI"),
 ("Backend", "Node.js, Express, FastAPI, Flask, REST APIs, webhooks, WebSockets"),
 ("Data &amp; cloud", "PostgreSQL, Redis, AWS (EC2, S3, Organizations), Docker, Nginx, PM2"),
 ("Voice &amp; AI", "Twilio Voice &amp; SMS, ElevenLabs conversational agents, speech-to-text"),
 ("Identity &amp; integrations", "Microsoft Entra ID, Microsoft Graph, OAuth2/OIDC, Zoho CRM, n8n, Zapier"),
]

story = [Paragraph("Omar Thompson", name), Spacer(1, 2),
 Paragraph("Lead Software Engineer · Qortex CX at CallQ · Full Stack (TypeScript, React, Node.js, PostgreSQL)", tag),
 Paragraph("Scottsdale, AZ · omar.a.thompson@gmail.com · linkedin.com/in/thoomar · github.com/thoomar · omar-portfolio-eta-two.vercel.app", contact),
 Paragraph("SUMMARY", h),
 Paragraph("Full stack engineer who builds the systems real teams run on: browser calling, CRM, AI voice agents and internal platforms. "
  "Lead engineer on Qortex CX, designed, built and operated end to end. Seven years in Amazon operations before engineering, "
  "so I build for how the business actually works.", body),
 Paragraph("EXPERIENCE", h)]
for t, dts, o, pts in jobs:
    head = Table([[Paragraph(t, role), Paragraph(dts, date)]], colWidths=[5.3 * inch, 2.1 * inch])
    head.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                              ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    story.append(KeepTogether([head, Paragraph(o, org)] + [Paragraph(p, bul, bulletText="•") for p in pts]))
story.append(Paragraph("TECHNICAL SKILLS", h))
for k, v in skills:
    story.append(Paragraph(f"<b>{k}:</b> {v}", body))
story.append(Paragraph("EDUCATION", h))
story.append(Paragraph("<b>Full Stack Web Development (React.js)</b> · Sabio School of Software Engineering", body))

doc = SimpleDocTemplate("public/Omar_Thompson_Resume.pdf", pagesize=letter, leftMargin=0.55*inch, rightMargin=0.55*inch,
    topMargin=0.5*inch, bottomMargin=0.45*inch, title="Omar Thompson — Résumé", author="Omar Thompson")
doc.build(story)
