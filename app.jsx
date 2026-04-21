const { useState, useEffect, useRef, Fragment } = React;

// =========== DATA ===========

const INQUIRIES = [
  {
    id: "omv",
    co: "OMV AG",
    contact: "Sarah Mueller",
    role: "Sales Director Austria",
    email: "sarah.mueller@omv.com",
    subject: "Conference + 25 Rooms - Apr 15-17",
    status: "Awaiting Review",
    statusCol: "var(--gold)",
    rev: 9530,
    rooms: "25 SGL",
    nights: "2",
    dates: "Apr 15-17, 2026",
    conference: "30 pax, 2 days",
    fb: "Lunch buffet x2",
    priority: "HIGH",
    time: "09:23",
    ratePerNight: 119,
    corpRate: "EUR 99-119",
    proposalId: "ANG-2026-0342",
    emailBody: `Dear Reservations Team,

we are planning an executive off-site for our sales leadership from April 15-17, 2026 and require a room block of 25 single rooms for 2 nights, as well as a conference room for 30 people including full tech package.

Requirements:
- 25 single rooms (DUS/SUS), 2 nights
- Conference room, 30 pax, 2 days
- Lunch buffet for 30 pax on both days
- Projector, screen, high-speed WiFi

As a returning corporate client we rely on our established rate agreement. Please send us a proposal by EOD Friday.

Best regards,
Sarah Mueller
Sales Director Austria
OMV AG`,
    timeline: [
      { t: "09:23:00", agent: "EMAIL", label: "Incoming", col: "var(--accent)", text: "From sarah.mueller@omv.com - Conference + 25 Rooms - Apr 15-17" },
      { t: "09:23:02", agent: "AI", label: "Parsed (2.3s)", col: "var(--green)", text: "Extracted: 25 SGL, 2 nights (Apr 15-17), Conference 30 pax, F&B incl. Company: OMV AG. Priority: HIGH. Estimated revenue range: EUR 8,000-10,500." },
      { t: "09:23:28", agent: "SYSTEM", label: "Auto-Reply Sent", col: "var(--accent)", text: "Sent to sarah.mueller@omv.com: 'Thank you, Ms. Mueller. Your proposal for 25 rooms at The Lakeview Vienna will be ready within 2 hours.'" },
      { t: "09:23:52", agent: "AI", label: "Pricing (8.7s)", col: "var(--gold)", text: "Market analysis: Novum Kavalier EUR 95, the niu Franz EUR 109, Mercure City Center EUR 119, NH Wien City EUR 135. Event: Vienna Medical Congress (Apr 13-16). Occupancy: 82%. Recommended: EUR 119/night (hold OMV corp rate ceiling)." },
      { t: "09:23:58", agent: "SYSTEM", label: "PDF Ready", col: "var(--purple)", text: "Proposal ANG-2026-0342.pdf generated (3 pages). Total: EUR 9,530. Ready for human review." },
      { t: "09:24:00", agent: "STATUS", label: "Awaiting", col: "var(--gold)", text: "Proposal queued for human review. Notification sent to revenue manager." },
    ],
    competitors: [
      { name: "Novum Hotel Kavalier", rate: 95, col: "var(--accent)" },
      { name: "the niu Franz (Holiday Inn)", rate: 109, col: "var(--green)" },
      { name: "Mercure Vienna City Center", rate: 119, col: "var(--gold)" },
      { name: "NH Wien City", rate: 135, col: "var(--purple)" },
    ],
    event: { name: "Vienna Medical Congress (Apr 13-16)", desc: "700K+ visitors. Demand: +15-25%." },
    breakdown: [
      { label: "Accommodation", desc: "25 SGL x 2 nights x EUR 119", amount: "EUR 5,950" },
      { label: "Conference Room", desc: '"Alster" (40 pax) x 2 days', amount: "EUR 1,300" },
      { label: "F&B", desc: "Lunch Buffet x 30 pax x 2 days", amount: "EUR 2,280" },
      { label: "Tech Package", desc: "Projector, screen, WiFi", amount: "incl." },
    ],
    pmsBooking: [
      ["Group Block", "GRP-2026-0342"],
      ["Rooms", "25 SGL, Floor 4"],
      ["Conference", '"Alster", Apr 15-16'],
      ["Catering", "Lunch Buffet, 30 pax x 2"],
      ["Status", "Tentative"],
    ],
  },
  {
    id: "verbund",
    co: "Verbund AG",
    contact: "Klaus Huber",
    role: "Events Manager",
    email: "k.huber@verbund.com",
    subject: "Group 40 DBL, 3 nights - May 12-15",
    status: "Pricing",
    statusCol: "var(--gold)",
    rev: 22400,
    rooms: "40 DBL",
    nights: "3",
    dates: "May 12-15, 2026",
    conference: "Gala dinner, 80 pax",
    fb: "Gala + 2 breakfasts",
    priority: "HIGH",
    time: "09:38",
    ratePerNight: 149,
    emailBody: "Sehr geehrtes Team, wir brauchen 40 Doppelzimmer fuer 3 Naechte vom 12.-15. Mai und einen Festsaal fuer eine Gala mit 80 Personen ...",
  },
  {
    id: "vig",
    co: "Vienna Insurance Group",
    contact: "Maria Bauer",
    role: "HR Business Partner",
    email: "maria.bauer@vig.com",
    subject: "Workshop + 15 Rooms - Apr 22-23",
    status: "Sent",
    statusCol: "var(--green)",
    rev: 5200,
    rooms: "15 SGL",
    nights: "1",
    dates: "Apr 22-23",
    time: "09:15",
    ratePerNight: 115,
  },
  {
    id: "mondial",
    co: "Mondial Events",
    contact: "Thomas Roth",
    role: "Event Producer",
    email: "t.roth@mondial.at",
    subject: "Event 60 DBL, June 8-12",
    status: "New",
    statusCol: "var(--accent)",
    rev: 38000,
    rooms: "60 DBL",
    nights: "4",
    dates: "Jun 8-12, 2026",
    priority: "HIGH",
    time: "09:43",
  },
  {
    id: "post",
    co: "Austrian Post",
    contact: "Petra Huber",
    role: "Office Manager",
    email: "p.huber@post.at",
    subject: "Room Block 8 SGL - Apr 28",
    status: "Sent",
    statusCol: "var(--green)",
    rev: 2100,
    rooms: "8 SGL",
    nights: "1",
    dates: "Apr 28-29",
    time: "09:02",
  },
  {
    id: "siemens",
    co: "Siemens Austria",
    contact: "Dr. Andreas Weber",
    role: "Training Lead",
    email: "andreas.weber@siemens.com",
    subject: "Training 20 SGL + Meeting - May 3-5",
    status: "Review",
    statusCol: "var(--gold)",
    rev: 8600,
    rooms: "20 SGL",
    nights: "2",
    dates: "May 3-5",
    time: "10:01",
  },
  {
    id: "bmw",
    co: "BMW Group",
    contact: "Julia Richter",
    role: "Corporate Travel",
    email: "julia.richter@bmw.com",
    subject: "Management Retreat 30 DBL - Jun 15-18",
    status: "Pricing",
    statusCol: "var(--gold)",
    rev: 28500,
    rooms: "30 DBL",
    nights: "3",
    dates: "Jun 15-18",
    priority: "HIGH",
    time: "10:15",
  },
];

const AI_ACTIVITY = [
  { time: "10:16", text: "BMW Group: market analysis started - 4 competitors", col: "var(--gold)" },
  { time: "10:15", text: "BMW Group: inquiry parsed in 1.8s", col: "var(--green)" },
  { time: "10:02", text: "Siemens Austria: proposal ready for review", col: "var(--purple)" },
  { time: "10:01", text: "Siemens Austria: auto-reply sent", col: "var(--accent)" },
  { time: "09:43", text: "Mondial Events: inquiry flagged HIGH priority", col: "var(--red)" },
  { time: "09:25", text: "OMV AG: PMS booking confirmed - Group GRP-2026-0342", col: "var(--accent)" },
];

// Settings sections (AI Configuration)
const SETTINGS_SECTIONS = [
  {
    title: "PRICING RULES",
    col: "var(--gold)",
    items: [
      { label: "Min Rate (Floor)", value: "EUR 89/night", desc: "Never go below this, even for repeat clients" },
      { label: "Max Rate (Ceiling)", value: "EUR 195/night", desc: "Cap for automated proposals" },
      { label: "Margin Floor", value: "15%", desc: "AI won't suggest below this margin" },
      { label: "Event Surcharge", value: "Auto (+15-25%)", desc: "Based on PredictHQ demand signal" },
      { label: "Repeat Client Discount", value: "5-8%", desc: "Applied for returning corporate clients" },
    ],
  },
  {
    title: "UPSELL CATALOG",
    col: "var(--green)",
    items: [
      { label: "Gala Dinner", value: "EUR 65/pp", desc: "Triggered for groups > 20 pax" },
      { label: "Airport Shuttle", value: "EUR 420/bus", desc: "Triggered for international inquiries" },
      { label: "Suite Upgrade (Lead)", value: "EUR 89/night", desc: "Auto-suggested for team lead room" },
      { label: "Coffee Break Package", value: "EUR 18/pp", desc: "Triggered for conference bookings" },
      { label: "Team Building Activity", value: "EUR 45/pp", desc: "Triggered for retreat/offsite inquiries" },
    ],
  },
  {
    title: "AUTOMATION & WORKFLOW",
    col: "var(--accent)",
    items: [
      { label: "Auto-Response", value: "ON", desc: "Send confirmation within 30 seconds" },
      { label: "Auto-PMS Booking", value: "ON", desc: "Block rooms in HotelKey after approval" },
      { label: "Follow-Up Timer", value: "48h", desc: "Nudge if no response from client" },
      { label: "Approval Required Above", value: "EUR 20,000", desc: "Smaller proposals auto-send" },
      { label: "Competitor Rate Shopping", value: "Lighthouse API", desc: "4 competitors configured" },
    ],
  },
];

// =========== UTILITIES ===========

const formatEUR = (n) => "EUR " + n.toLocaleString("en-US");

const Bdg = ({ text, col }) => (
  <span className="bdg" style={{ color: col, background: `color-mix(in srgb, ${col} 12%, transparent)` }}>{text}</span>
);

const Avatar = ({ initials = "AK" }) => <div className="avatar">{initials}</div>;

// =========== SHELL ===========

const BrowserChrome = ({ children, url = "app.isq7.io/dashboard" }) => (
  <div className="chrome">
    <div className="chrome-bar">
      <div className="dots"><div className="dot r"/><div className="dot y"/><div className="dot g"/></div>
      <div className="url-bar">
        <div className="url-pill">
          <span className="lock">{"🔒"}</span>
          <span>https://{url}</span>
        </div>
      </div>
      <div className="chrome-spacer" />
    </div>
    <div className="chrome-content">{children}</div>
  </div>
);

const Sidebar = ({ active, onNav }) => {
  const items = [
    { k: "inbox", label: "Inquiries", count: 3 },
    { k: "analytics", label: "Analytics" },
    { k: "pricing", label: "Rate Shopping" },
    { k: "settings", label: "AI Configuration" },
  ];
  return (
    <div className="sidebar">
      <div className="logo-block">
        <div className="logo-mark">7</div>
        <div className="logo-name">isq7</div>
      </div>
      {items.map((it) => (
        <button key={it.k} className={"nav-item " + (active === it.k ? "active" : "")} onClick={() => onNav(it.k)}>
          <span style={{ flex: 1, textAlign: "left" }}>{it.label}</span>
          {it.count && <span style={{ fontSize: 12, color: "var(--gold)", fontWeight: 700 }}>{it.count}</span>}
        </button>
      ))}
      <div className="hotel-meta">
        <div className="name">The Lakeview Vienna</div>
        <div className="group">Grandview Hotel Group</div>
      </div>
    </div>
  );
};

const TopBar = ({ title, subtitle, live, breadcrumb, onBack }) => (
  <div className="topbar">
    <div className="title">
      {onBack && <button className="btn-ghost" onClick={onBack} style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 16 }}>{"←"}</span> Back</button>}
      <h1>{title}</h1>
      {subtitle && <div className="sub">{subtitle}</div>}
      {live && <div className="live-dot"><div className="d" /><span>LIVE</span></div>}
    </div>
    <Avatar initials="AK" />
  </div>
);

const Toast = ({ text, col, onDone }) => {
  useEffect(() => {
    const t = setTimeout(() => onDone && onDone(), 3500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="toast">
      <div className="inner" style={{ borderColor: `color-mix(in srgb, ${col} 30%, transparent)`, borderLeftColor: col }}>
        <div style={{ fontSize: 15, color: "var(--text)", fontWeight: 600 }}>{text}</div>
      </div>
    </div>
  );
};

// =========== INBOX ===========

const Inbox = ({ onOpen }) => (
  <div className="fade-in">
    <div className="inq-header">
      <div>CLIENT</div>
      <div>INQUIRY</div>
      <div>STATUS</div>
      <div>REVENUE</div>
      <div>TIME</div>
      <div />
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {INQUIRIES.map((inq) => (
        <div key={inq.id} className="inq-row" onClick={() => onOpen(inq.id)}>
          <div>
            <div className="co">{inq.co}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{inq.contact}</div>
          </div>
          <div className="subj">{inq.subject}</div>
          <div><Bdg text={inq.status} col={inq.statusCol} /></div>
          <div className="rev">{formatEUR(inq.rev)}</div>
          <div className="t">{inq.time}</div>
          <div className="arrow">{"›"}</div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 24, padding: "18px 22px", background: "rgba(96, 165, 250, 0.04)", border: "1px solid rgba(96, 165, 250, 0.2)", borderRadius: 12 }}>
      <div style={{ fontSize: 13, color: "var(--accent)", letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>AI ACTIVITY - LAST 30 MIN</div>
      {AI_ACTIVITY.map((a, i) => (
        <div key={i} style={{ display: "flex", gap: 14, padding: "6px 0", fontSize: 13, color: "var(--text-sub)" }}>
          <span className="mono txt-muted" style={{ flex: "0 0 50px" }}>{a.time}</span>
          <span style={{ color: a.col, flex: "0 0 6px", display: "flex", alignItems: "center" }}>{"•"}</span>
          <span>{a.text}</span>
        </div>
      ))}
    </div>
  </div>
);

// =========== INQUIRY DETAIL (Thread) ===========

const InquiryThread = ({ inq, onReview }) => (
  <div className="fade-in" style={{ display: "flex", gap: 28 }}>
    <div style={{ flex: 1 }}>
      <div className="card" style={{ marginBottom: 16, padding: "18px 22px", borderLeft: "3px solid var(--accent)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ fontSize: 13, color: "var(--accent)", letterSpacing: 2, fontWeight: 700 }}>ORIGINAL INQUIRY</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }} className="mono">{inq.time}</div>
        </div>
        <div style={{ fontSize: 15, color: "var(--text)", marginBottom: 2 }}><b>{inq.contact}</b> <span style={{ color: "var(--text-muted)" }}>&lt;{inq.email}&gt;</span></div>
        <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 10 }}>{inq.role}</div>
        <div className="email-block">{inq.emailBody || "(no email body captured)"}</div>
      </div>
      <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, margin: "24px 0 14px" }}>AI PROCESSING TIMELINE</div>
      {(inq.timeline || []).map((ev, i) => (
        <div key={i} className="tl-item">
          <div className="tl-time">{ev.t}</div>
          <div className="tl-spine" style={{ background: ev.col }} />
          <div className="tl-card">
            <div className="card" style={{ padding: "14px 18px" }}>
              <div className="head">
                <Bdg text={ev.agent} col={ev.col} />
                <span className="lab">{ev.label}</span>
              </div>
              <div className="body">{ev.text}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ flex: "0 0 340px", display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="card" style={{ padding: 22 }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>INQUIRY DETAILS</div>
        {[["Client", inq.co], ["Contact", inq.contact], ["Rooms", inq.rooms], ["Nights", `${inq.nights} (${inq.dates})`], ["Conference", inq.conference || "-"], ["F&B", inq.fb || "-"], ["Priority", inq.priority || "STANDARD"]].map((r, i) => (
          <div key={i} className="detail-row">
            <span className="lab">{r[0]}</span>
            <span className="val" style={{ color: r[0] === "Priority" && r[1] === "HIGH" ? "var(--red)" : "var(--text)" }}>{r[1]}</span>
          </div>
        ))}
      </div>
      {inq.timeline && inq.ratePerNight && (
        <div className="card" style={{ padding: 22, borderColor: "var(--gold-muted)" }}>
          <div style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>PROPOSAL READY</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "var(--green)", fontFamily: "var(--font-m)" }}>{formatEUR(inq.rev)}</div>
          <div style={{ fontSize: 14, color: "var(--text-sub)", marginTop: 6 }}>EUR {inq.ratePerNight}/night &times; 25 &times; 2 + Conference + F&B</div>
          <button className="btn-primary" style={{ width: "100%", marginTop: 14, justifyContent: "center" }} onClick={onReview}>Review Proposal {"→"}</button>
        </div>
      )}
    </div>
  </div>
);

// =========== PRICING ===========

const PricingView = ({ inq, onApprove, onBack }) => {
  const comps = inq.competitors || [];
  const maxRate = 140;
  return (
    <div className="fade-in" style={{ display: "flex", gap: 28 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: "var(--accent)", letterSpacing: 3, fontWeight: 700, marginBottom: 14 }}>COMPETITOR RATES - VIENNA {inq.dates.toUpperCase()}</div>
        {comps.map((h, i) => (
          <div key={i} className="comp-row">
            <div className="pill" style={{ background: h.col }} />
            <div className="name">{h.name}</div>
            <div className="rate">EUR {h.rate}</div>
            <div className="comp-bar">
              <div className="fill" style={{ background: h.col, width: `${(h.rate / maxRate) * 100}%` }} />
            </div>
          </div>
        ))}
        {inq.event && (
          <div style={{ marginTop: 14, padding: "18px 22px", background: "rgba(248, 113, 113, 0.06)", border: "1px solid rgba(248, 113, 113, 0.2)", borderRadius: 12 }}>
            <div style={{ marginBottom: 8 }}><Bdg text="EVENT DETECTED" col="var(--red)" /></div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{inq.event.name}</div>
            <div style={{ fontSize: 14, color: "var(--text-sub)", marginTop: 4 }}>{inq.event.desc}</div>
          </div>
        )}
        <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
          <div className="stat-card">
            <div className="lab">OCCUPANCY</div>
            <div className="val txt-gold">82%</div>
          </div>
          <div className="stat-card">
            <div className="lab">COMPETITOR AVG</div>
            <div className="val" style={{ color: "var(--accent)" }}>EUR 115</div>
          </div>
          <div className="stat-card">
            <div className="lab">OMV CORP RATE</div>
            <div className="val" style={{ color: "var(--green)" }}>{inq.corpRate}</div>
          </div>
        </div>
      </div>
      <div style={{ flex: "0 0 380px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="card-lg" style={{ borderColor: "var(--gold-muted)", boxShadow: "0 0 30px var(--gold-glow)" }}>
          <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, marginBottom: 20 }}>AI RECOMMENDATION</div>
          {inq.breakdown.map((row, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < inq.breakdown.length - 1 ? "1px solid var(--border)" : "none" }}>
              <span style={{ fontSize: 14, color: "var(--text-sub)" }}>{row.label}</span>
              <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-m)" }}>{row.amount}</span>
            </div>
          ))}
          <div style={{ height: 2, background: "var(--gold-muted)", margin: "14px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 18, fontWeight: 800 }}>TOTAL</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: "var(--green)", fontFamily: "var(--font-m)" }}>{formatEUR(inq.rev)}</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={onApprove}>Approve &amp; Send</button>
            <button className="btn-secondary" style={{ padding: "14px 16px" }}>Adjust</button>
          </div>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <div style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 2, fontWeight: 700, marginBottom: 10 }}>WHY EUR 119?</div>
          <div style={{ fontSize: 14, color: "var(--text-sub)", lineHeight: 1.7 }}>
            Medical Congress drives +15-25% demand. Market could bear more. OMV = repeat client on {inq.corpRate} corp rate - we hold their ceiling while competitors surge. Retention compounds.
          </div>
        </div>
      </div>
    </div>
  );
};

// =========== APPROVAL (Success + PMS) ===========

const ApprovalView = ({ inq, onBack }) => {
  const [pmsDone, setPmsDone] = useState(false);
  const [showToast1, setShowToast1] = useState(true);
  const [showToast2, setShowToast2] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => {
      setPmsDone(true);
      setShowToast2(true);
    }, 1800);
    return () => clearTimeout(t1);
  }, []);
  return (
    <div className="fade-in" style={{ display: "flex", gap: 32 }}>
      {showToast1 && <Toast text="Proposal approved and sent to sarah.mueller@omv.com" col="var(--green)" onDone={() => setShowToast1(false)} />}
      {showToast2 && <Toast text="PMS: 25 rooms + conference room blocked in HotelKey" col="var(--accent)" onDone={() => setShowToast2(false)} />}
      <div style={{ flex: 1 }}>
        <div className="card-xl" style={{ borderColor: "rgba(34, 197, 94, 0.3)", boxShadow: "0 0 20px rgba(34, 197, 94, 0.15)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div className="mono" style={{ fontSize: 13, color: "var(--text-muted)", letterSpacing: 2 }}>{inq.proposalId}</div>
            <Bdg text="APPROVED" col="var(--green)" />
          </div>
          <div style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 6 }}>{inq.co} - {inq.contact}, {inq.role}</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>Conference + 25 Single Rooms</div>
          <div style={{ fontSize: 17, color: "var(--text-sub)", marginBottom: 20 }}>{inq.dates} ({inq.nights} nights)</div>
          <div style={{ background: "var(--bg)", borderRadius: 12, padding: 20, marginBottom: 20 }}>
            {inq.breakdown.map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < inq.breakdown.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{r.label}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{r.desc}</div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{r.amount}</div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 14, borderTop: "2px solid var(--gold-muted)" }}>
              <span style={{ fontSize: 18, fontWeight: 800 }}>Total (excl. VAT)</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: "var(--green)", fontFamily: "var(--font-m)" }}>{formatEUR(inq.rev)}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", background: "rgba(34, 197, 94, 0.08)", borderRadius: 12, border: "1px solid rgba(34, 197, 94, 0.3)" }}>
            <div style={{ fontSize: 22, color: "var(--green)" }}>{"✓"}</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--green)" }}>Proposal sent successfully</div>
              <div style={{ fontSize: 14, color: "var(--text-sub)" }}>PDF emailed to {inq.email} at 09:25</div>
            </div>
          </div>
          {pmsDone && (
            <div className="fade-in" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", background: "rgba(96, 165, 250, 0.06)", borderRadius: 12, border: "1px solid rgba(96, 165, 250, 0.25)", marginTop: 12 }}>
              <div style={{ fontSize: 22, color: "var(--accent)" }}>{"✓"}</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--accent)" }}>PMS Reservation Created</div>
                <div style={{ fontSize: 14, color: "var(--text-sub)" }}>25 SGL (Floor 4) + Conference "Alster" blocked in HotelKey. Group ID: GRP-2026-0342.</div>
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <button className="btn-primary" style={{ background: "linear-gradient(135deg, var(--accent), #818cf8)" }} onClick={onBack}>{"←"} Back to Inbox</button>
            <button className="btn-secondary">View in HotelKey</button>
          </div>
        </div>
      </div>
      <div style={{ flex: "0 0 340px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="card" style={{ padding: 22 }}>
          <div style={{ fontSize: 12, color: "var(--accent)", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>PROCESSING TIMELINE</div>
          {[
            { t: "09:23:00", e: "Email received", col: "var(--accent)" },
            { t: "09:23:02", e: "AI parsed (2.3s)", col: "var(--green)" },
            { t: "09:23:28", e: "Auto-reply sent", col: "var(--accent)" },
            { t: "09:23:52", e: "Price calculated", col: "var(--gold)" },
            { t: "09:23:58", e: "PDF generated", col: "var(--purple)" },
            { t: "09:25:12", e: "Approved & sent", col: "var(--green)" },
            ...(pmsDone ? [{ t: "09:25:14", e: "PMS rooms blocked", col: "var(--accent)" }] : []),
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "6px 0" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.col }} />
              <span className="mono" style={{ fontSize: 12, color: "var(--text-muted)", flex: "0 0 75px" }}>{s.t}</span>
              <span style={{ fontSize: 14, color: "var(--text-sub)" }}>{s.e}</span>
            </div>
          ))}
        </div>
        {pmsDone && (
          <div className="card fade-in" style={{ padding: 22, borderColor: "rgba(96, 165, 250, 0.2)" }}>
            <div style={{ fontSize: 12, color: "var(--accent)", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>PMS AUTO-BOOKING</div>
            {inq.pmsBooking.map((r, i) => (
              <div key={i} className="detail-row">
                <span className="lab">{r[0]}</span>
                <span className="val" style={{ color: r[0] === "Status" ? "var(--gold)" : "var(--text)" }}>{r[1]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// =========== ANALYTICS ===========

const Analytics = () => {
  const won = INQUIRIES.filter(i => i.status === "Sent").length;
  const pipeline = INQUIRIES.reduce((s, i) => s + i.rev, 0);
  const avg = Math.round(pipeline / INQUIRIES.length);
  return (
    <div className="fade-in">
      <div className="stat-grid">
        <div className="stat-card"><div className="lab">INQUIRIES</div><div className="val" style={{ color: "var(--accent)" }}>12</div></div>
        <div className="stat-card"><div className="lab">PROPOSALS SENT</div><div className="val" style={{ color: "var(--green)" }}>{won}</div></div>
        <div className="stat-card"><div className="lab">AWAITING REVIEW</div><div className="val txt-gold">3</div></div>
        <div className="stat-card"><div className="lab">AVG RESPONSE</div><div className="val" style={{ color: "var(--green)" }}>28s</div></div>
        <div className="stat-card"><div className="lab">PIPELINE</div><div className="val txt-gold" style={{ fontFamily: "var(--font-m)" }}>EUR {(pipeline / 1000).toFixed(0)}K</div></div>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 2 }}>
          <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, marginBottom: 14 }}>INQUIRIES FUNNEL - LAST 30 DAYS</div>
          <div className="card" style={{ padding: 24 }}>
            {[
              { label: "Received", val: 247, col: "var(--accent)", pct: 100 },
              { label: "Parsed by AI", val: 247, col: "var(--green)", pct: 100 },
              { label: "Priced", val: 247, col: "var(--gold)", pct: 100 },
              { label: "Proposal Sent", val: 198, col: "var(--purple)", pct: 80 },
              { label: "Won", val: 31, col: "var(--green)", pct: 12.5 },
            ].map((s, i) => (
              <div key={i} style={{ marginBottom: i < 4 ? 12 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{s.label}</span>
                  <span style={{ fontSize: 14, color: "var(--text-muted)", fontFamily: "var(--font-m)" }}>{s.val}</span>
                </div>
                <div style={{ height: 10, background: "rgba(255,255,255,0.06)", borderRadius: 5, overflow: "hidden" }}>
                  <div style={{ width: `${s.pct}%`, height: "100%", background: s.col, borderRadius: 5 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, margin: "28px 0 14px" }}>ACTIVE INQUIRIES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="inq-header" style={{ padding: "0 20px 4px" }}>
              <div>CLIENT</div><div>INQUIRY</div><div>STATUS</div><div>REVENUE</div><div>TIME</div><div/>
            </div>
            {INQUIRIES.slice(0, 7).map((inq) => (
              <div key={inq.id} style={{ display: "grid", gridTemplateColumns: "2fr 3fr 1.2fr 1.3fr 0.9fr 0.4fr", gap: 12, alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 20px" }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{inq.co}</div>
                <div style={{ fontSize: 13, color: "var(--text-sub)" }}>{inq.subject}</div>
                <div><Bdg text={inq.status} col={inq.statusCol} /></div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--gold)", fontFamily: "var(--font-m)" }}>{formatEUR(inq.rev)}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-m)" }}>{inq.time}</div>
                <div style={{ textAlign: "right", color: "var(--text-muted)" }}>{"›"}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, marginBottom: 14 }}>AI SUGGESTIONS</div>
          {[
            { title: "Lower your Late Checkout", desc: "Drop EUR 25 -> EUR 19. Projected +28% conversion.", col: "var(--green)" },
            { title: "Bundle F&B for groups 40+", desc: "Add 'Gala Dinner' default. Historic uplift: EUR 2,150/event.", col: "var(--gold)" },
            { title: "Approval threshold", desc: "Raise auto-send cap EUR 20K -> 25K. Saves 3h/month for you.", col: "var(--accent)" },
            { title: "OMV retention working", desc: "6 repeat wins in 90 days. Keep EUR 99-119 corp band.", col: "var(--purple)" },
          ].map((s, i) => (
            <div key={i} className="card" style={{ marginBottom: 10, padding: "14px 18px", borderLeft: `3px solid ${s.col}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: "var(--text-sub)", lineHeight: 1.55 }}>{s.desc}</div>
            </div>
          ))}
          <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 3, fontWeight: 700, margin: "22px 0 14px" }}>TOP SEGMENTS</div>
          <div className="card" style={{ padding: 18 }}>
            {[
              { seg: "Corporate", pct: 47, col: "var(--accent)" },
              { seg: "MICE", pct: 32, col: "var(--gold)" },
              { seg: "Leisure Groups", pct: 21, col: "var(--purple)" },
            ].map((s, i) => (
              <div key={i} style={{ marginBottom: i < 2 ? 10 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 13 }}>{s.seg}</span>
                  <span style={{ fontSize: 13, fontFamily: "var(--font-m)", color: "var(--text-muted)" }}>{s.pct}%</span>
                </div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${s.pct}%`, height: "100%", background: s.col }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =========== PRICING / RATE SHOPPING ===========

const RateShopping = () => (
  <div className="fade-in">
    <div style={{ fontSize: 13, color: "var(--accent)", letterSpacing: 3, fontWeight: 700, marginBottom: 14 }}>LIVE MARKET - VIENNA APR 15-17</div>
    <div className="card" style={{ padding: 22, marginBottom: 18 }}>
      <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
        <div className="stat-card" style={{ textAlign: "left" }}>
          <div className="lab" style={{ textAlign: "left" }}>YOUR CURRENT ASK</div>
          <div className="val" style={{ color: "var(--gold)", fontFamily: "var(--font-m)", fontSize: 32, textAlign: "left" }}>EUR 119</div>
        </div>
        <div className="stat-card" style={{ textAlign: "left" }}>
          <div className="lab" style={{ textAlign: "left" }}>COMP AVG</div>
          <div className="val" style={{ color: "var(--accent)", fontFamily: "var(--font-m)", fontSize: 32, textAlign: "left" }}>EUR 115</div>
        </div>
        <div className="stat-card" style={{ textAlign: "left" }}>
          <div className="lab" style={{ textAlign: "left" }}>POSITION</div>
          <div className="val" style={{ color: "var(--green)", fontSize: 32, textAlign: "left" }}>+3.5%</div>
        </div>
        <div className="stat-card" style={{ textAlign: "left" }}>
          <div className="lab" style={{ textAlign: "left" }}>DEMAND</div>
          <div className="val" style={{ color: "var(--red)", fontSize: 32, textAlign: "left" }}>+19%</div>
        </div>
      </div>
    </div>
    {[
      { name: "Novum Hotel Kavalier", rate: 95, trend: "-2", col: "var(--accent)", stars: "3", dist: "4.2 km" },
      { name: "the niu Franz (Holiday Inn)", rate: 109, trend: "+4", col: "var(--green)", stars: "4", dist: "2.1 km" },
      { name: "Mercure Vienna City Center", rate: 119, trend: "+6", col: "var(--gold)", stars: "4", dist: "1.8 km" },
      { name: "NH Wien City", rate: 135, trend: "+12", col: "var(--purple)", stars: "4", dist: "0.9 km" },
    ].map((h, i) => (
      <div key={i} className="comp-row" style={{ padding: "18px 22px", marginBottom: 10 }}>
        <div className="pill" style={{ background: h.col }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{h.name}</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{h.stars}* &middot; {h.dist} away</div>
        </div>
        <div style={{ fontSize: 13, color: h.trend.startsWith("+") ? "var(--red)" : "var(--green)", fontFamily: "var(--font-m)", marginRight: 12 }}>{h.trend.startsWith("+") ? "▲" : "▼"} EUR {h.trend}</div>
        <div className="rate">EUR {h.rate}</div>
        <div className="comp-bar">
          <div className="fill" style={{ background: h.col, width: `${(h.rate / 140) * 100}%` }} />
        </div>
      </div>
    ))}
    <div style={{ marginTop: 22, padding: "18px 22px", background: "rgba(196, 160, 60, 0.05)", border: "1px solid var(--gold-muted)", borderRadius: 12 }}>
      <div style={{ fontSize: 13, color: "var(--gold)", letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>AI INSIGHT</div>
      <div style={{ fontSize: 14, color: "var(--text-sub)", lineHeight: 1.65 }}>Medical Congress (Apr 13-16) is driving NH Wien City +12% vs. last week. Your EUR 119 holds the OMV corp rate ceiling while staying below Mercure. Suggest keeping retention pricing - 6 repeat wins in 90 days justify the approach.</div>
    </div>
  </div>
);

// =========== SETTINGS ===========

const Settings = () => (
  <div className="fade-in" style={{ display: "flex", gap: 22 }}>
    {SETTINGS_SECTIONS.map((sec, si) => (
      <div key={si} className="cfg-col">
        <div className="cfg-head" style={{ color: sec.col }}>{sec.title}</div>
        {sec.items.map((item, ii) => (
          <div key={ii} className="cfg-item" style={{ borderLeftColor: sec.col }}>
            <div className="top">
              <span className="lab">{item.label}</span>
              <span className="val" style={{ color: sec.col }}>{item.value}</span>
            </div>
            <div className="desc">{item.desc}</div>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// =========== APP ROOT ===========

const App = () => {
  const [section, setSection] = useState("inbox");
  const [inquiryId, setInquiryId] = useState(null);
  const [stage, setStage] = useState("thread"); // thread | pricing | approved

  const inq = inquiryId ? INQUIRIES.find(i => i.id === inquiryId) : null;

  const onNav = (s) => {
    setSection(s);
    setInquiryId(null);
    setStage("thread");
  };

  const onOpenInquiry = (id) => {
    setInquiryId(id);
    setStage("thread");
  };

  const onBackToInbox = () => {
    setInquiryId(null);
    setStage("thread");
    setSection("inbox");
  };

  // Determine top bar content
  let topTitle = "Inquiries";
  let topSubtitle = "Today";
  let showLive = true;
  let topBack = null;

  if (section === "analytics") { topTitle = "Analytics"; topSubtitle = "Last 30 days"; showLive = true; }
  else if (section === "pricing") { topTitle = "Rate Shopping"; topSubtitle = "Vienna, Apr 15-17"; showLive = true; }
  else if (section === "settings") { topTitle = "AI Configuration"; topSubtitle = "The Lakeview Vienna"; showLive = false; }

  if (inq) {
    topBack = onBackToInbox;
    if (stage === "thread") { topTitle = inq.co; topSubtitle = inq.subject; showLive = false; }
    else if (stage === "pricing") { topTitle = "Smart Pricing"; topSubtitle = `${inq.proposalId} - ${inq.co}`; showLive = false; }
    else if (stage === "approved") { topTitle = "Proposal Review"; topSubtitle = inq.proposalId; showLive = false; }
  }

  // Body content
  let body;
  if (inq) {
    if (stage === "thread") body = <InquiryThread inq={inq} onReview={() => setStage("pricing")} />;
    else if (stage === "pricing") body = <PricingView inq={inq} onApprove={() => setStage("approved")} onBack={() => setStage("thread")} />;
    else if (stage === "approved") body = <ApprovalView inq={inq} onBack={onBackToInbox} />;
  } else if (section === "inbox") body = <Inbox onOpen={onOpenInquiry} />;
  else if (section === "analytics") body = <Analytics />;
  else if (section === "pricing") body = <RateShopping />;
  else if (section === "settings") body = <Settings />;

  return (
    <BrowserChrome>
      <Sidebar active={section} onNav={onNav} />
      <div className="main">
        <TopBar title={topTitle} subtitle={topSubtitle} live={showLive} onBack={topBack} />
        <div className="content">{body}</div>
      </div>
    </BrowserChrome>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
