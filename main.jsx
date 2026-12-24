// import { lengthInScenes } from "./camera";
// import emailjs from "@emailjs/browser";
// import React, { useState, useLayoutEffect } from "react";
// import { createRoot } from "react-dom/client";
// import {
//   Menu,
//   X,
//   CalendarDays,
//   Instagram,
//   MapPin,
//   BookOpen,
//   GraduationCap,
// } from "lucide-react";
// import Tour from "./Tour";
// import "@fontsource/dm-sans/400.css";
// import "@fontsource/dm-sans/600.css";
// import "@fontsource/dm-serif-display/400.css";
// import "@fontsource/dm-serif-display/400-italic.css";
// import "./style.css";
// import "./tour.css";

// const courseDetails = {
//   "Government Job Exams": "Prepare for government recruitment exams. Ask which batches cover your target exam.",
//   "IIT JEE": "Build problem-solving skills in physics, chemistry and mathematics for engineering entrance exams.",
//   "NEET": "Study biology, physics and chemistry for the medical entrance exam.",
//   "Spoken English": "Practise everyday conversations, pronunciation and speaking with confidence.",
//   "Tuition for All Classes": "Get help with school subjects at your grade level. Ask about your class and board.",
// };
// const courses = Object.keys(courseDetails);
// const locationsByName = {
//   "Pandori Phangure": {
//     address: "Pandori Phangure, Pandori Khangurian, Punjab 144105",
//     map: "https://maps.app.goo.gl/DkJiTBt5qs5JB6U99?g_st=iw",
//   },
//   Sandhra: {
//     address: "Near petrol pump, Sandhra, Punjab 144105",
//     map: "https://maps.app.goo.gl/eaLG5HHjTtGbf3rR9?g_st=iw",
//   },
//   "Kot Fatuhi": {
//     address: "Kot Fatuhi, Punjab 144519",
//     map: "https://maps.app.goo.gl/wnPazzzeWRQ4YHCz5?g_st=iw",
//   },
// };
// const centres = Object.keys(locationsByName);
// const nav = {
//   home: "Home",
//   about: "About us",
//   tour: "How it works",
//   courses: "Courses",
//   centres: "Our centres",
// };
// const instagram = "primetop_academy";
// const emailConfig = {
//   serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
//   templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//   publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
// };

// const emailConfigured = Boolean(
//   emailConfig.serviceId &&
//   emailConfig.templateId &&
//   emailConfig.publicKey
// );
// function Brand() {
//   return (
//     <a className="brand" href="#home">
//       <img src="/primetop.jpg" width="50" height="50" alt="" />
//       <span>
//         PrimeTop<small>ACADEMY</small>
//       </span>
//     </a>
//   );
// }
// function Header({ page }) {
//   const [open, set] = useState(false);
//   return (
//     <header className={page === "tour" || page === "home" ? "overlay" : ""}>
//       <div
//         className="wrap bar"
//         onClick={(e) => {
//           const link = e.target.closest("a");
//           if (link) {
//             set(false);
//             if (link.hash === location.hash)
//               window.dispatchEvent(new Event("hashchange"));
//           }
//         }}
//       >
//         <Brand />
//         <nav className={open ? "open" : ""}>
//           {Object.entries(nav).map(([id, label]) => (
//             <a key={id} className={page === id ? "active" : ""} href={"#" + id}>
//               {label}
//             </a>
//           ))}
//         </nav>
//         <a className="button" href="#counselling">
//           <CalendarDays />
//           Book Free counselling
//         </a>
//         <button
//           className="menu"
//           aria-label="Toggle menu"
//           aria-expanded={open}
//           onClick={() => set(!open)}
//         >
//           {open ? <X /> : <Menu />}
//         </button>
//       </div>
//     </header>
//   );
// }
// function Listing({ locations = false }) {
//   const items = locations ? centres : courses,
//     Icon = locations ? MapPin : BookOpen;
//   return (
//     <section className="wrap section">
//       <div className="tag">{locations ? "Visit us" : "Academics"}</div>
//       <h2>{locations ? "Our three centres" : "Explore courses"}</h2>
//       <p>
//         {locations
//           ? "Find a PrimeTop Academy classroom in Punjab and choose a centre for free counselling."
//           : "Choose a course to ask about fees, batch timings and availability at your centre."}
//       </p>
//       <div className="grid">
//         {items.map((x) => (
//           <article key={x} className={locations ? "branch" : undefined}>
//             <Icon />
//             <h3>{x}</h3>
//             <p>
//               {locations
//                 ? locationsByName[x].address
//                 : courseDetails[x]}
//             </p>
//             {locations && (
//               <a
//                 className="directions"
//                 href={locationsByName[x].map}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label={"Open " + x + " in Google Maps"}
//               >
//                 Open in Google Maps
//               </a>
//             )}
//             <a
//               href={
//                 "#counselling?" +
//                 (locations ? "centre" : "course") +
//                 "=" +
//                 encodeURIComponent(x)
//               }
//             >
//               Request counselling
//             </a>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }
// function About() {
//   return (
//     <section className="wrap section">
//       <div className="tag">About PrimeTop Academy</div>
//       <h2>Two teachers, one classroom.</h2>
//       <p>
//         Our students come to one of three centres for class. A teacher joins
//         live on screen to teach the lesson, see raised hands and answer
//         questions. A second teacher stays in the room to help students work
//         through problems at their desks.
//       </p>
//       <a className="button" href="#tour">
//         Tour the classroom
//       </a>
//       <h3>For schools and colleges</h3>
//       <p>
//         Speak with the academy about the classroom setup, how students
//         participate and the role of each teacher.
//       </p>
//       <a className="outline" href="#counselling?institution=1">
//         <GraduationCap />
//         Request a meeting
//       </a>
//     </section>
//   );
// }
// function Booking({ query }) {
//   const q = new URLSearchParams(query),
//     [institution, set] = useState(q.has("institution")),
//     [status, setStatus] = useState("");
//   const today = new Date().toLocaleDateString("sv-SE", {
//     timeZone: "Asia/Kolkata",
//   });
//   async function submit(e) {
//     e.preventDefault();

//     if (!emailConfigured) {
//       setStatus("Email service is not configured.");
//       return;
//     }

//     if (status === "Sending…") return;

//     setStatus("Sending…");

//     try {
//       await emailjs.sendForm(
//         emailConfig.serviceId,
//         emailConfig.templateId,
//         e.currentTarget,
//         {
//           publicKey: emailConfig.publicKey
//         }
//       );

//       setStatus(
//         "Appointment requested successfully! Our team will contact you shortly."
//       );

//     } catch (error) {
//       console.error("EmailJS error:", error);

//       setStatus(
//         "Unable to submit your request. Please try again."
//       );
//     }
//   }
//   return (
//     <section className="wrap section booking">
//       <div className="tag">Appointments</div>
//       <h2>{institution ? "Request a meeting" : "Book free counselling"}</h2>
//       <p>
//         {emailConfigured
//           ? "The academy will call you to confirm your appointment."
//           : "Demo form · Use sample details only. Email delivery is not connected."}
//       </p>
//       <form onSubmit={submit}>
//         <label>
//           Enquiry type
//           <select
//             name="type"
//             value={institution ? "Institution" : "Parent / student"}
//             onChange={(e) => set(e.target.value === "Institution")}
//           > -
//             <option>Parent/student</option>
//             <option>Institution</option>
//           </select>
//         </label>
//         <label>
//           Full name
//           <input required name="name" autoComplete="name" />
//         </label>
//         <label>
//           Phone number
//           <input
//             name="phone"
//             type="tel"
//             required
//             pattern="[0-9]{10}"
//             placeholder="10 digits"
//           />
//         </label>
//         {institution ? (
//           <label>
//             Institution
//             <input name="institution" required />
//           </label>
//         ) : (
//           <label>
//             Course
//             <select name="course" defaultValue={q.get("course") || ""}>
//               <option value="">Help me choose</option>
//               {courses.map((x) => (
//                 <option key={x}>{x}</option>
//               ))}
//             </select>
//           </label>
//         )}
//         <label>
//           Preferred centre
//           <select name="centre" defaultValue={q.get("centre") || ""}>
//             <option value="">Any centre</option>
//             {centres.map((x) => (
//               <option key={x}>{x}</option>
//             ))}
//           </select>
//         </label>
//         <label>
//           Preferred date
//           <input name="date" required type="date" min={today} />
//         </label>
//         <label>
//           Preferred time (IST)
//           <input required type="time" name="time" />
//         </label>
//         <button
//           className="button"
//           disabled={status === "Sending…"}
//         >
//           {emailConfigured
//             ? "Request appointment"
//             : "Preview request"}
//         </button>
//       </form>
//       <p role="status">{status}</p>
//     </section>
//   );
// }
// function App() {
//   const [route, set] = useState(location.hash);
//   const [page, query] = route.slice(1).split("?");
//   const home = !page || page === "home" || page === "tour";
//   useLayoutEffect(() => {
//     function navigate() {
//       set(location.hash);
//       requestAnimationFrame(() =>
//         window.scrollTo({
//           top:
//             location.hash === "#tour"
//               ? (document.querySelector(".track").offsetHeight -
//                 document.querySelector(".stage").offsetHeight) /
//               lengthInScenes
//               : 0,
//           behavior: "instant",
//         }),
//       );
//     }
//     addEventListener("hashchange", navigate);
//     navigate();
//     return () => removeEventListener("hashchange", navigate);
//   }, []);
//   return (
//     <>
//       <Header page={page || "home"} />
//       <main>
//         {home ? (
//           <>
//             <Tour />
//             <Listing />
//             <Listing locations />
//             <About />
//           </>
//         ) : page === "about" ? (
//           <About />
//         ) : page === "counselling" ? (
//           <Booking key={route} query={query} />
//         ) : (
//           <Listing locations={page === "centres"} />
//         )}
//       </main>
//       <footer>
//         <div className="wrap">
//           <Brand />
//           <a href="#courses">Courses</a>
//           <a href="#centres">Our centres</a>
//           <a href="#counselling">Counselling</a>
//           <a
//             href={"https://www.instagram.com/" + instagram + "/"}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Instagram />@{instagram}
//           </a>
//         </div>
//       </footer>
//     </>
//   );
// }
// createRoot(document.getElementById("root")).render(<App />);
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
import "./founder.css";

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
function Founder() {
  const qualifications = [
    {
      title: "Doctor of Philosophy (Ph.D.) in Management",
      points: [
        "Specialisation: Management.",
        "Academic interest: Management, Marketing and Educational Services.",
        "Research orientation: Understanding educational institutions, service quality, student development and parental decision-making.",
      ],
    },
    {
      title: "Master of Business Administration (MBA)",
      points: [
        "Specialisation: Finance and Financial Markets.",
        "Academic focus: Financial management, business strategy, financial markets and organisational development.",
      ],
    },
    {
      title: "Bachelor of Science (B.Sc. Hons.) in Agriculture",
      points: [
        "Academic background in agricultural sciences.",
        "Understanding of agricultural systems, rural development and the importance of education in rural communities.",
      ],
    },
  ];
  const vision = [
    "Quality tuition for Classes 6th–12th.",
    "IIT-JEE and NEET preparation.",
    "Government job examination preparation.",
    "Digital learning facilities and technology-enabled classrooms.",
    "Career counselling and educational guidance.",
    "Skill development and professional courses.",
    "Affordable educational opportunities for students from different backgrounds.",
  ];
  const principles = [
    ["Accessible Education", "Quality education should be affordable and accessible to everyone."],
    ["Student-Centric Learning", "Every student has different abilities, goals and learning requirements."],
    ["Technology Integration", "Digital education can make learning more engaging and accessible."],
    ["Discipline and Development", "Academic success requires consistency, discipline and proper guidance."],
    ["Career-Oriented Education", "Education should prepare students not only for examinations but also for future opportunities."],
  ];
  return (
    <section className="founder" aria-labelledby="founder-heading">
      <div className="tag">Meet Our Founder</div>
      <div className="founder-hero">
        <figure className="founder-portrait">
          <div className="founder-photo-frame">
            <img
              src="/ajay-keshav.webp"
              alt="Ajay Keshav, Founder and Director of PrimeTop Digital Academy"
              width="1536"
              height="2048"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Founder &amp; Director · PrimeTop Digital Academy</figcaption>
        </figure>
        <div className="founder-intro">
          <h2 id="founder-heading">Ajay <em>Keshav</em></h2>
          <p className="founder-role">Founder &amp; Director – PrimeTop Digital Academy</p>
          <p className="founder-lead">Building a better future through accessible, quality-driven and technology-enabled education.</p>
          <h3>About the Founder</h3>
          <p>Ajay Keshav is the Founder of PrimeTop Digital Academy, an educational initiative established with the vision of making quality education, career guidance and professional learning opportunities accessible to students, particularly in rural and semi-urban communities.</p>
          <p>With an interdisciplinary academic background in Management, Finance and Agriculture, he brings together knowledge of business administration, financial management and the agricultural sector.</p>
          <p>His vision is to develop PrimeTop Digital Academy into a comprehensive educational platform where students can access academic tuition, competitive examination preparation, career counselling, digital learning and skill development under one roof.</p>
          <p>He believes that education should not be limited to classroom teaching. It should empower individuals with knowledge, confidence, practical skills and the ability to make better decisions about their future.</p>
        </div>
      </div>

      <div className="founder-block">
        <div className="tag">Academic background</div>
        <h3>Academic Qualifications</h3>
        <div className="founder-qualifications">
          {qualifications.map(({ title, points }, index) => (
            <article className="founder-degree" key={title}>
              <span className="founder-number" aria-hidden="true">0{index + 1}</span>
              <GraduationCap aria-hidden="true" />
              <h4>{title}</h4>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>

      <div className="founder-block founder-vision">
        <div>
          <div className="tag">Our direction</div>
          <h3>Vision Behind PrimeTop Digital Academy</h3>
          <p>PrimeTop Digital Academy was established with the objective of creating more than a conventional tuition centre.</p>
          <p>The founder envisions an integrated educational ecosystem that provides:</p>
        </div>
        <ul className="founder-checklist">
          {vision.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      <div className="founder-block">
        <div className="tag">What we believe</div>
        <h3>Our Founder’s Educational Philosophy</h3>
        <blockquote className="founder-quote">“Every student deserves the right guidance, the right learning environment and the opportunity to achieve their full potential.”</blockquote>
        <p>The founder believes in five fundamental principles:</p>
        <ol className="founder-principles">
          {principles.map(([title, description]) => (
            <li key={title}><strong>{title}</strong><span>{description}</span></li>
          ))}
        </ol>
      </div>

      <div className="founder-block founder-sdg">
        <div className="founder-sdg-mark" aria-hidden="true"><span>04</span><small>Quality<br />Education</small><BookOpen /></div>
        <div>
          <div className="tag">Education for all</div>
          <h3>Our Commitment to SDG 4</h3>
          <p>PrimeTop Digital Academy supports the vision of United Nations Sustainable Development Goal 4 (Quality Education), which promotes inclusive and equitable quality education and lifelong learning opportunities for all.</p>
          <p>Through accessible learning facilities, academic support, digital education and career guidance, the academy aims to contribute towards improving educational opportunities in underserved communities.</p>
        </div>
      </div>

      <div className="founder-message">
        <div className="tag">A personal note</div>
        <h3>Message from the Founder</h3>
        <blockquote>
          <p>“Education is one of the most powerful tools for transforming individuals and communities. My objective behind establishing PrimeTop Digital Academy is to create an environment where students do not simply study to pass examinations but develop the knowledge, confidence and skills required to build successful futures.</p>
          <p>I envision PrimeTop as a trusted educational destination that brings academic learning, competitive examination preparation, technology and career guidance together.</p>
          <p>Our journey is guided by one simple belief: <strong>Education Beyond.</strong>”</p>
        </blockquote>
        <div className="founder-signature">
          <strong>Ajay Keshav</strong>
          <span>Founder &amp; Director</span>
          <span>PrimeTop Digital Academy</span>
        </div>
        <div className="founder-contact">
          <a href="https://www.primetopacademy.in">www.primetopacademy.in</a>
          <a href="tel:+919501271370">+91 95012 71370</a>
        </div>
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
      <Founder />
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
          > -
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
