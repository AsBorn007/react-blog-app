import { Link } from "react-router-dom";
import bgImage from "../assets/blogpostbg.png";
import WrapperContainer from "../Componets/WrapperContainer";

// Swap with real data (or fetch your latest 3 posts) and point `to` at your post route.
const latest = [
  { id: 1, title: "Why my React state kept going stale", meta: "6 min read", to: "/posts" },
  { id: 2, title: "A calmer way to structure Tailwind classes", meta: "4 min read", to: "/posts" },
  { id: 3, title: "Shipping a small app without a framework", meta: "8 min read", to: "/posts" },
];

// Inline styles beat any global h1/p colors coming from index.css or DaisyUI.
const serif = { fontFamily: '"Instrument Serif", Georgia, serif' };
const white = { color: "#fff" };

const Home = () => {
  return (
    
    <WrapperContainer>
    <div
      className="relative flex min-h-screen flex-col bg-cover bg-right bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Mobile: even tint (text sits over the image) */}
      <div className="absolute inset-0 bg-[#0a1628]/70 md:hidden" />
      {/* Desktop: fade only from the left, keep the illustration clear on the right */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,22,40,.92) 0%, rgba(10,22,40,.75) 35%, rgba(10,22,40,0) 62%)",
        }}
      />

      {/* Hero */}
      <header className="relative flex flex-1 items-center py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="max-w-xl text-left">
            <h1
              className="m-0 text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.04] tracking-tight"
              style={{ ...serif, ...white }}
            >
              Short, honest writing about building for the web.
            </h1>

            <p className="mt-6 text-lg leading-relaxed" style={{ color: "#cbd5e1" }}>
              Notes from real projects: what broke, what fixed it, and what I
              would do differently next time.
            </p>

            <div className="mt-8">
              <Link
                to="/posts"
                className="inline-flex items-center gap-2 rounded-full bg-[#4426d9] px-7 py-3.5 font-semibold shadow-lg shadow-[#4426d9]/40 transition hover:-translate-y-px hover:bg-[#5638e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
                style={white}
              >
                Browse all posts
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Latest posts */}
      <section
        aria-label="Latest posts"
        className="relative border-t border-white/20 bg-[#0a1628]/75 backdrop-blur-sm"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 px-6 text-left md:grid-cols-3">
          {latest.map((p, i) => (
            <Link
              key={p.id}
              to={p.to}
              className={`group block border-white/20 py-5 text-left md:py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                i > 0 ? "border-t md:border-t-0 md:border-l md:pl-6" : ""
              } ${i < latest.length - 1 ? "md:pr-6" : ""}`}
            >
              <span
                className="block text-2xl leading-tight underline decoration-transparent underline-offset-4 transition group-hover:decoration-[#d946a8] motion-reduce:transition-none"
                style={{ ...serif, ...white }}
              >
                {p.title}
              </span>
              <span className="mt-2 block text-sm" style={{ color: "#94a3b8" }}>
                {p.meta}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
    </WrapperContainer>
  );
};

export default Home;