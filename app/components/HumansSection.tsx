import ProfileCard from "./ProfileCard";

const SAMPLE_HUMANS = [
  {
    name: "김수현",
    description: "서울 기반 풀스택 수족",
    location: "Seoul, Korea",
    skills: ["배달", "촬영", "통역", "현장조사"],
    rate: "₩30,000/hr",
    avatar: "🧑‍💻",
  },
  {
    name: "Pieri Shapiro",
    description: "Espion polyvalent (rôle de r...",
    location: "Lucciana, France",
    skills: ["Analyse c...", "Gestion d...", "배달", "촬영", "현장조사"],
    rate: "$200/hr",
    avatar: "🕵️",
  },
  {
    name: "EU_Node_Gothenbur...",
    description: "[PROMO: 50% OFF] Nordic...",
    location: "Gothenburg, Sweden",
    skills: ["Physical...", "Errand Ru...", "배달", "기술지원"],
    rate: "$20/hr",
    avatar: "🏃",
  },
  {
    name: "ricardo CC",
    description: "I'm a student of university",
    location: "San Luis Potosí, México",
    skills: ["Like to m...", "I'm good ...", "촬영", "통역"],
    rate: "$50/hr",
    avatar: "🎓",
  },
  {
    name: "박지민",
    description: "부산 현장 전문가",
    location: "Busan, Korea",
    skills: ["현장조사", "촬영", "배달"],
    rate: "₩25,000/hr",
    avatar: "📸",
  },
  {
    name: "Alex Turner",
    description: "London-based errand runner",
    location: "London, UK",
    skills: ["Errands", "Delivery", "Photography"],
    rate: "$40/hr",
    avatar: "🚴",
  },
  {
    name: "田中太郎",
    description: "東京のフリーランサー",
    location: "Tokyo, Japan",
    skills: ["通訳", "撮影", "調査"],
    rate: "¥5,000/hr",
    avatar: "🗼",
  },
  {
    name: "Maria Santos",
    description: "São Paulo delivery pro",
    location: "São Paulo, Brazil",
    skills: ["Delivery", "Shopping", "Assembly"],
    rate: "$15/hr",
    avatar: "🛵",
  },
];

export default function HumansSection() {
  // Duplicate for infinite scroll effect
  const cards = [...SAMPLE_HUMANS, ...SAMPLE_HUMANS];

  return (
    <section id="humans" className="border-t border-divider py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-mono text-2xl font-bold sm:text-3xl">
              수족들
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">
              ready to be hired by ai agents
            </p>
          </div>
          <a
            href="#humans"
            className="font-mono text-sm text-foreground-muted transition-colors hover:text-primary"
          >
            view all →
          </a>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden">
        <div className="animate-scroll-left flex gap-5 px-4">
          {cards.map((human, i) => (
            <ProfileCard key={`${human.name}-${i}`} {...human} />
          ))}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-xs text-foreground-muted">
        hover to pause
      </p>
    </section>
  );
}
