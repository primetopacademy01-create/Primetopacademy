import { lengthInScenes } from "./camera";
import emailjs from "@emailjs/browser";
import React, { useState, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  X,
  CalendarDays,
  Instagram,
  MapPin,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import Tour from "./Tour";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "./style.css";
import "./tour.css";

const courseDetails = {
  "Government Job Exams": "Prepare for government recruitment exams. Ask which batches cover your target exam.",
  "IIT JEE": "Build problem-solving skills in physics, chemistry and mathematics for engineering entrance exams.",
  "NEET": "Study biology, physics and chemistry for the medical entrance exam.",
  "Spoken English": "Practise everyday conversations, pronunciation and speaking with confidence.",
  "Tuition for All Classes": "Get help with school subjects at your grade level. Ask about your class and board.",
};
const courses = Object.keys(courseDetails);
const locationsByName = {
  "Pandori Phangure": {
    address: "Pandori Phangure, Pandori Khangurian, Punjab 144105",
    map: "https://maps.app.goo.gl/DkJiTBt5qs5JB6U99?g_st=iw",
  },
  Sandhra: {
    address: "Near petrol pump, Sandhra, Punjab 144105",
    map: "https://maps.app.goo.gl/eaLG5HHjTtGbf3rR9?g_st=iw",
  },
  "Kot Fatuhi": {
    address: "Kot Fatuhi, Punjab 144519",
    map: "https://maps.app.goo.gl/wnPazzzeWRQ4YHCz5?g_st=iw",
  },
};
const centres = Object.keys(locationsByName);
const nav = {
  home: "Home",
  about: "About us",
  tour: "How it works",
  courses: "Courses",
  centres: "Our centres",
};
const instagram = "primetop_academy";
const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
};

const emailConfigured = Boolean(
  emailConfig.serviceId &&
  emailConfig.templateId &&
  emailConfig.publicKey
);
function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/primetop.jpg" width="50" height="50" alt="" />
      <span>
        PrimeTop<small>ACADEMY</small>
      </span>
    </a>
  );
}
function Header({ page }) {
  const [open, set] = useState(false);
  return (
    <header className={page === "tour" || page === "home" ? "overlay" : ""}>
      <div
        className="wrap bar"
        onClick={(e) => {
          const link = e.target.closest("a");
          if (link) {
            set(false);
            if (link.hash === location.hash)
              window.dispatchEvent(new Event("hashchange"));
          }
        }}
      >
        <Brand />
        <nav className={open ? "open" : ""}>
          {Object.entries(nav).map(([id, label]) => (
            <a key={id} className={page === id ? "active" : ""} href={"#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button" href="#counselling">
          <CalendarDays />
          Book Free counselling
        </a>
        <button
          className="menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Listing({ locations = false }) {
  const items = locations ? centres : courses,
    Icon = locations ? MapPin : BookOpen;
  return (
    <section className="wrap section">
      <div className="tag">{locations ? "Visit us" : "Academics"}</div>
      <h2>{locations ? "Our three centres" : "Explore courses"}</h2>
      <p>
        {locations
          ? "Find a PrimeTop Academy classroom in Punjab and choose a centre for free counselling."
          : "Choose a course to ask about fees, batch timings and availability at your centre."}
      </p>
      <div className="grid">
        {items.map((x) => (
          <article key={x} className={locations ? "branch" : undefined}>
            <Icon />
            <h3>{x}</h3>
            <p>
              {locations
                ? locationsByName[x].address
                : courseDetails[x]}
            </p>
            {locations && (
              <a
                className="directions"
                href={locationsByName[x].map}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Open " + x + " in Google Maps"}
              >
                Open in Google Maps
              </a>
            )}
            <a
              href={
                "#counselling?" +
                (locations ? "centre" : "course") +
                "=" +
                encodeURIComponent(x)
              }
            >
              Request counselling
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="wrap section">
      <div className="tag">About PrimeTop Academy</div>
      <h2>Two teachers, one classroom.</h2>
      <p>
        Our students come to one of three centres for class. A teacher joins
        live on screen to teach the lesson, see raised hands and answer
        questions. A second teacher stays in the room to help students work
        through problems at their desks.
      </p>
      <a className="button" href="#tour">
        Tour the classroom
      </a>
      <h3>For schools and colleges</h3>
      <p>
        Speak with the academy about the classroom setup, how students
        participate and the role of each teacher.
      </p>
      <a className="outline" href="#counselling?institution=1">
        <GraduationCap />
        Request a meeting
      </a>
    </section>
  );
}
function Booking({ query }) {
  const q = new URLSearchParams(query),
    [institution, set] = useState(q.has("institution")),
    [status, setStatus] = useState("");
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Kolkata",
  });
  async function submit(e) {
    e.preventDefault();

    if (!emailConfigured) {
      setStatus("Email service is not configured.");
      return;
    }

    if (status === "Sending…") return;

    setStatus("Sending…");

    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        e.currentTarget,
        {
          publicKey: emailConfig.publicKey
        }
      );

      setStatus(
        "Appointment requested successfully! Our team will contact you shortly."
      );

    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus(
        "Unable to submit your request. Please try again."
      );
    }
  }
  return (
    <section className="wrap section booking">
      <div className="tag">Appointments</div>
      <h2>{institution ? "Request a meeting" : "Book free counselling"}</h2>
      <p>
        {emailConfigured
          ? "The academy will call you to confirm your appointment."
          : "Demo form · Use sample details only. Email delivery is not connected."}
      </p>
      <form onSubmit={submit}>
        <label>
          Enquiry type
          <select
            name="type"
            value={institution ? "Institution" : "Parent / student"}
            onChange={(e) => set(e.target.value === "Institution")}
          >
            <option>Parent/student</option>
            <option>Institution</option>
          </select>
        </label>
        <label>
          Full name
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            required
            pattern="[0-9]{10}"
            placeholder="10 digits"
          />
        </label>
        {institution ? (
          <label>
            Institution
            <input name="institution" required />
          </label>
        ) : (
          <label>
            Course
            <select name="course" defaultValue={q.get("course") || ""}>
              <option value="">Help me choose</option>
              {courses.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          Preferred centre
          <select name="centre" defaultValue={q.get("centre") || ""}>
            <option value="">Any centre</option>
            {centres.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" required type="date" min={today} />
        </label>
        <label>
          Preferred time (IST)
          <input required type="time" name="time" />
        </label>
        <button
          className="button"
          disabled={status === "Sending…"}
        >
          {emailConfigured
            ? "Request appointment"
            : "Preview request"}
        </button>
      </form>
      <p role="status">{status}</p>
    </section>
  );
}
function App() {
  const [route, set] = useState(location.hash);
  const [page, query] = route.slice(1).split("?");
  const home = !page || page === "home" || page === "tour";
  useLayoutEffect(() => {
    function navigate() {
      set(location.hash);
      requestAnimationFrame(() =>
        window.scrollTo({
          top:
            location.hash === "#tour"
              ? (document.querySelector(".track").offsetHeight -
                document.querySelector(".stage").offsetHeight) /
              lengthInScenes
              : 0,
          behavior: "instant",
        }),
      );
    }
    addEventListener("hashchange", navigate);
    navigate();
    return () => removeEventListener("hashchange", navigate);
  }, []);
  return (
    <>
      <Header page={page || "home"} />
      <main>
        {home ? (
          <>
            <Tour />
            <Listing />
            <Listing locations />
            <About />
          </>
        ) : page === "about" ? (
          <About />
        ) : page === "counselling" ? (
          <Booking key={route} query={query} />
        ) : (
          <Listing locations={page === "centres"} />
        )}
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <a href="#courses">Courses</a>
          <a href="#centres">Our centres</a>
          <a href="#counselling">Counselling</a>
          <a
            href={"https://www.instagram.com/" + instagram + "/"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram />@{instagram}
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
