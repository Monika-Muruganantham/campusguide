import React, { useMemo, useState } from "react";
import { ArrowRight, Building2, CalendarDays, ChevronDown, Clock3, GraduationCap, HelpCircle, Library, Mail, MapPin, Menu, Phone, Search, ShieldCheck, Sparkles, Users, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Section = "home" | "departments" | "facilities" | "contacts" | "procedures" | "faqs";
type IconType = LucideIcon;

type Department = { name: string; code: string; head: string; location: string; email: string };
type Facility = { name: string; icon: IconType; description: string; timing: string };
type Contact = { name: string; phone: string; email: string };
type Procedure = { name: string; steps: string[] };
type FAQ = { question: string; answer: string };

const departments: Department[] = [
  { name: "Computer Science & Engineering", code: "CSE", head: "Dr. Department Head", location: "Academic Block A • 2nd Floor", email: "cse@college.edu" },
  { name: "Electronics & Communication Engineering", code: "ECE", head: "Dr. Department Head", location: "Academic Block B • 1st Floor", email: "ece@college.edu" },
  { name: "Mechanical Engineering", code: "MECH", head: "Dr. Department Head", location: "Academic Block C • Ground Floor", email: "mech@college.edu" },
  { name: "Information Technology", code: "IT", head: "Dr. Department Head", location: "Academic Block A • 1st Floor", email: "it@college.edu" }
];

const facilities: Facility[] = [
  { name: "Central Library", icon: Library, description: "Books, journals, digital resources and reading spaces.", timing: "Mon–Sat • 8:30 AM–7:00 PM" },
  { name: "Administrative Office", icon: Building2, description: "Certificates, student records, fees and general administration.", timing: "Mon–Fri • 9:00 AM–4:30 PM" },
  { name: "Examination Cell", icon: GraduationCap, description: "Exam registration, hall tickets, results and academic records.", timing: "Academic Block • Ground Floor" },
  { name: "Placement Cell", icon: Users, description: "Training, placement drives, company coordination and career support.", timing: "Placement Block • 1st Floor" },
  { name: "Student Support", icon: ShieldCheck, description: "Guidance for student services, welfare and campus assistance.", timing: "Student Affairs • Ground Floor" },
  { name: "Auditorium", icon: CalendarDays, description: "Venue for seminars, events, workshops and college functions.", timing: "Main Campus • Near Block A" }
];

const contacts: Contact[] = [
  { name: "Principal's Office", phone: "044-0000-0001", email: "principal@college.edu" },
  { name: "Administrative Office", phone: "044-0000-0002", email: "office@college.edu" },
  { name: "Examination Cell", phone: "044-0000-0003", email: "exam@college.edu" },
  { name: "Placement Cell", phone: "044-0000-0004", email: "placement@college.edu" },
  { name: "Library", phone: "044-0000-0005", email: "library@college.edu" },
  { name: "Transport Office", phone: "044-0000-0006", email: "transport@college.edu" },
  { name: "Hostel Office", phone: "044-0000-0007", email: "hostel@college.edu" },
  { name: "Student Affairs", phone: "044-0000-0008", email: "studentsupport@college.edu" }
];

const procedures: Procedure[] = [
  { name: "Bonafide Certificate", steps: ["Get the bonafide application form.", "Fill in student and purpose details.", "Obtain department approval.", "Submit the form to the administrative office.", "Collect the certificate after processing."] },
  { name: "Duplicate ID Card", steps: ["Report the lost ID card to the office.", "Submit the duplicate ID request.", "Pay the applicable replacement fee.", "Provide a recent photograph if required.", "Collect the new ID card."] },
  { name: "On-Duty (OD) Request", steps: ["Download or collect the OD form.", "Enter event/program details and dates.", "Get faculty/department approval.", "Submit the approved form before the event.", "Keep the approved copy for records."] },
  { name: "Exam Registration", steps: ["Check the examination notification.", "Verify eligible subjects and fee details.", "Complete registration within the deadline.", "Save the acknowledgement.", "Contact the examination cell for corrections."] }
];

const faqs: FAQ[] = [
  { question: "Where can I get my bonafide certificate?", answer: "Start with the Administrative Office. Follow the Bonafide Certificate procedure listed on this portal." },
  { question: "How do I contact the examination cell?", answer: "Use the Examination Cell contact shown in the Important Contacts section." },
  { question: "Where is the central library?", answer: "The library is located in the main academic campus. Exact floor and timings can be updated by the college." },
  { question: "How can I find my department?", answer: "Open Departments to see the department location, head and office email." },
  { question: "Where can I get placement information?", answer: "Visit the Placement Cell section or contact the Placement Cell." },
  { question: "What are the college working hours?", answer: "Use the official timings published by your college. The prototype currently uses sample timings." }
];

const navItems: Array<[Section, string]> = [
  ["home", "Home"], ["departments", "Departments"], ["facilities", "Facilities"],
  ["contacts", "Contacts"], ["procedures", "Procedures"], ["faqs", "FAQs"]
];

export default function App() {
  const [section, setSection] = useState<Section>("home");
  const [q, setQ] = useState("");
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const go = (s: Section) => {
    setSection(s);
    setMobile(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const x = q.toLowerCase();
    const found: Array<{ title: string; section: Section; kind: string }> = [];
    faqs.filter(a => `${a.question} ${a.answer}`.toLowerCase().includes(x))
      .forEach(a => found.push({ title: a.question, section: "faqs", kind: "FAQ" }));
    facilities.filter(a => `${a.name} ${a.description}`.toLowerCase().includes(x))
      .forEach(a => found.push({ title: a.name, section: "facilities", kind: "Facility" }));
    departments.filter(a => `${a.name} ${a.code} ${a.head} ${a.location}`.toLowerCase().includes(x))
      .forEach(a => found.push({ title: a.name, section: "departments", kind: "Department" }));
    return found.slice(0, 6);
  }, [q]);

  return <div>
    <header>
      <button className="brand" onClick={() => go("home")}>
        <span className="logo"><GraduationCap /></span>
        <span><b>Campus<span>Guide</span></b><small>Student Information Portal</small></span>
      </button>
      <nav className={mobile ? "open" : ""}>
        {navItems.map(([key, label]) => <button key={key} className={section === key ? "active" : ""} onClick={() => go(key)}>{label}</button>)}
      </nav>
      <button className="men" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
    </header>

    {section === "home" ? <>
      <section className="hero">
        <div>
          <label><Sparkles /> YOUR DIGITAL CAMPUS COMPANION</label>
          <h1>Everything you need to<br /><em>know about your college.</em></h1>
          <p>Find departments, facilities, important contacts, student procedures and answers to common questions — all in one place.</p>
          <div className="search">
            <Search />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={'Ask or search — e.g. "Where is the library?"'} />
            {q && <button onClick={() => setQ("")}><X /></button>}
            {results.length > 0 && <div className="results">{results.map(r =>
              <button key={`${r.kind}-${r.title}`} onClick={() => { go(r.section); setQ(""); }}>
                <span>{r.title}</span><small>{r.kind}</small>
              </button>)}</div>}
          </div>
          <div className="quick">Popular:
            <button onClick={() => go("contacts")}>Contacts</button>
            <button onClick={() => go("departments")}>Departments</button>
            <button onClick={() => go("procedures")}>Bonafide</button>
            <button onClick={() => go("facilities")}>Library</button>
          </div>
        </div>
        <aside><strong>● Student Help Desk</strong><h2>Need help finding something?</h2><p>Start with our quick-access student guide.</p>
          <button onClick={() => go("contacts")}><Phone /> Contact someone <ArrowRight /></button>
          <button onClick={() => go("procedures")}><HelpCircle /> How do I...? <ArrowRight /></button>
          <button onClick={() => go("facilities")}><MapPin /> Find a facility <ArrowRight /></button>
        </aside>
      </section>

      <div className="stats">
        <div><b>24/7</b>Information access</div><div><b>8+</b>Key contacts</div>
        <div><b>4</b>Student procedures</div><div><b>1</b>Central guide</div>
      </div>

      <section className="section"><label>EXPLORE CAMPUS</label><h2>Find what you need, faster.</h2>
        <div className="grid">
          {[
            [GraduationCap, "Departments", "Find department locations, heads and office information.", "departments"],
            [Building2, "Campus Facilities", "Explore the library, offices, placement cell and more.", "facilities"],
            [Phone, "Important Contacts", "Quickly reach the right office or support team.", "contacts"],
            [HelpCircle, "Student Procedures", "Simple step-by-step guides for common requests.", "procedures"]
          ].map(([Icon, title, desc, target]) => {
            const CardIcon = Icon as IconType;
            return <button key={title as string} className="feature" onClick={() => go(target as Section)}>
              <i><CardIcon /></i><span><b>{title as string}</b><small>{desc as string}</small></span><ArrowRight />
            </button>;
          })}
        </div>
      </section>

      <div className="call"><div><label>BUILT FOR STUDENTS</label><h2>Less confusion. More confidence.</h2><p>One starting point for everyday college information.</p></div>
        <button onClick={() => go("faqs")}>Browse FAQs <ArrowRight /></button>
      </div>
    </> : <main>
      <label>CAMPUS GUIDE</label>
      <h1>{({ departments: "Departments", facilities: "Campus Facilities", contacts: "Important Contacts", procedures: "Student Procedures", faqs: "Frequently Asked Questions" } as Record<string, string>)[section]}</h1>
      <p className="notice">Prototype data — replace with verified college information before deployment.</p>

      {section === "departments" && <div className="grid">{departments.map(d =>
        <article key={d.code}><i><GraduationCap /></i><small className="tag">{d.code}</small><h3>{d.name}</h3>
          <p><Users /> {d.head}</p><p><MapPin /> {d.location}</p><p><Mail /> {d.email}</p>
        </article>)}</div>}

      {section === "facilities" && <div className="grid">{facilities.map(f => {
        const Icon = f.icon;
        return <article key={f.name}><i><Icon /></i><h3>{f.name}</h3><p>{f.description}</p><small><Clock3 /> {f.timing}</small></article>;
      })}</div>}

      {section === "contacts" && <div className="grid">{contacts.map(c =>
        <article key={c.name} className="contact"><i><Phone /></i><div><h3>{c.name}</h3>
          <a href={`tel:${c.phone}`}>{c.phone}</a><a href={`mailto:${c.email}`}>{c.email}</a>
        </div></article>)}</div>}

      {section === "procedures" && <div className="grid">{procedures.map(p =>
        <article key={p.name}><i>✓</i><h3>{p.name}</h3><ol>{p.steps.map((step, index) => <li key={index}>{step}</li>)}</ol></article>)}</div>}

      {section === "faqs" && <div className="faq">{faqs.map((f, i) =>
        <article key={f.question}><button onClick={() => setOpen(open === i ? null : i)}><b>{f.question}</b><ChevronDown className={open === i ? "rot" : ""} /></button>
          {open === i && <p>{f.answer}</p>}</article>)}</div>}
    </main>}

    <footer><b>Campus<span>Guide</span></b><p>A prototype for making college information easier to discover and access.</p><small>© 2026 CampusGuide</small></footer>
  </div>;
}
