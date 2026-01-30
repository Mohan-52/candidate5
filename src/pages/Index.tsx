import { HeaderSection } from "@/components/report/HeaderSection";
import { ScoreAnalytics } from "@/components/report/ScoreAnalytics";
import { InterviewSection } from "@/components/report/InterviewSection";
import { StrengthsAndImprovements } from "@/components/report/StrengthsAndImprovements";
import { InterviewerInsights } from "@/components/report/InterviewerInsights";
import { ResourcesSection } from "@/components/report/ResourcesSection";

const candidateData = {
  name: "Aman Mittal",
  recommendation: "Strong Hire",
  overallScore: 166,
  codingScore: 120,
  dsaScore: 8,
  resumeUrl:
    "https://nw-forms-backend-media-static.s3.ap-south-1.amazonaws.com/ccbp_prod/media/upload/resume/1764085546719_aman_R_3f827f6d-4ef5-46bf-8bde-b56121da3248.pdf",
  topinReportUrl:
    "https://config.topin.tech/candidate-statistics/bd5fe243-7983-4222-a1c2-86ad66e9c3fc/72c6ca2f-6837-498f-9001-be96681ef0d3",
};

const tr1Data = {
  type: "dsa" as const,
  title: "TR1 – DSA Interview",
  subtitle: "Moderate DSA | Greedy + Prefix Logic + Hashing",
  interviewer: "Komal",
  duration: "1 Hour 21 Minutes",
  focusAreas: [
    "Greedy Algorithms",
    "Two-Pointer Logic",
    "Arrays & Hashing",
    "Prefix/Suffix Techniques",
    "Optimization",
    "Edge-Case Handling",
  ],
  questions: ["Partition Labels", "Frequency of the Most Frequent Element"],
  insights: [
    {
      title: "Efficient Problem Solving",
      description:
        "Aman solved both problems with clarity, demonstrating strong command over greedy logic and frequency-based optimization patterns.",
    },
    {
      title: "Strong Optimization Awareness",
      description:
        "Converted brute-force logic into optimal solutions using sorting + prefix sums + sliding window.",
    },
    {
      title: "Clear Communication",
      description:
        "Explained algorithm choices and trade-offs in a structured and easy-to-follow manner.",
    },
  ],
  recordingTitle: "NxtWave Employability – DSA Interview",
  recordingSubtitle: "Aman Mittal – Recording Session",
  recordingUrl:
    "https://drive.google.com/file/d/1joTbt4RSP4ag2saXk6UlretoeciJ-LTi/view?usp=sharing",
};

const tr2Data = {
  type: "technical" as const,
  title: "TR2 – Technical & System Interview",
  subtitle: "Full Stack + System Reliability | Real-World Scenarios",
  interviewer: "Archita Sundaray",
  duration: "1 Hour 12 Minutes",
  focusAreas: [
    "DSA (arrays, prefix/suffix, hashing)",
    "Semantic HTML + Accessibility",
    "JavaScript Internals (closures, this, reconciliation)",
    "React Hooks + Controlled/Uncontrolled Components",
    "Backend (Node/Express, middleware, async)",
    "API Design + Pagination",
    "Resilience & Failover Strategies",
    "Database Indexing + Pagination queries",
  ],
  questions: [
    "Explain semantic HTML and its impact on accessibility + SEO.",
    "Solve: Product of Array Except Self (optimized).",
    "Design a paginated API for large product lists.",
    "Design a resilient backend handling third-party payment failures.",
    "Implement a stack using only queues and explain operations.",
  ],
  insights: [
    {
      title: "Strong Frontend & Backend Fundamentals",
      description:
        "Aman showcased excellent understanding of semantic HTML, React internals, Node.js middleware, and pagination design.",
    },
    {
      title: "Reliable System Thinking",
      description:
        "Demonstrated mature reasoning around backend resilience, retry queues, fallbacks, and transaction-safe flows.",
    },
    {
      title: "Solid DSA Approach",
      description:
        "Explained optimized solutions clearly with correct time and space complexity.",
    },
  ],
  recordingTitle: "NxtWave Employability – Technical Interview Round 2",
  recordingSubtitle: "Aman Mittal – Recording Session",
  recordingUrl:
    "https://drive.google.com/file/d/1btPSJpGV3_4qacWV99RIdWGLmON0Hw87/view?usp=sharing",
};

const strengths = [
  "Strong understanding of greedy & prefix-sum optimization patterns.",
  "Excellent frontend fundamentals including semantic HTML, flexbox/grid, and accessibility.",
  "Great command over JavaScript internals, closures, and React component behavior.",
  "Clear ability to design scalable backend APIs with proper pagination and middleware flow.",
  "Understands backend resilience strategies like retries, fallbacks, and safe failure handling.",
];

const improvements = [
  "Improve depth in advanced DSA topics like DP and graph algorithms.",
  "Strengthen low-level system design concepts such as caching and rate limiting.",
  "Explore more production-ready React patterns like memoization and virtualization.",
  "Work on more end-to-end backend projects to deepen architectural intuition.",
];

const resources = [
  {
    title: "Candidate Resume",
    description: "Full resume with education, skills, and experience details",
    url: candidateData.resumeUrl,
    type: "resume" as const,
  },
  {
    title: "Topin Tech Report",
    description: "Comprehensive assessment and statistics from Topin platform",
    url: candidateData.topinReportUrl,
    type: "report" as const,
  },
  {
    title: "DSA Interview Recording",
    description: "TR1 Interview Recording",
    url: tr1Data.recordingUrl,
    type: "recording" as const,
  },
  {
    title: "Technical Interview Recording",
    description: "TR2 Interview Recording",
    url: tr2Data.recordingUrl,
    type: "recording" as const,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <HeaderSection
          candidateName={candidateData.name}
          recommendation={candidateData.recommendation}
          overallScore={candidateData.overallScore}
          resumeUrl={candidateData.resumeUrl}
          topinReportUrl={candidateData.topinReportUrl}
        />

        <div className="mt-8 space-y-8">
          <ScoreAnalytics
            overallScore={candidateData.overallScore}
            codingScore={candidateData.codingScore}
            dsaScore={candidateData.dsaScore}
          />

          <InterviewSection {...tr1Data} />
          <InterviewSection {...tr2Data} />

          <StrengthsAndImprovements
            strengths={strengths}
            improvements={improvements}
          />

          <InterviewerInsights
            hiringSignal="Strong Hire"
            confidenceLevel="High (93%)"
            industryReadiness="Production Ready"
            summary="Aman Mittal stands out as a well-rounded full-stack engineer with strong analytical skills and practical backend knowledge. His clarity, structured thinking, and excellent communication make him highly suitable for production engineering roles. Both interviewers strongly recommend him for full-stack positions."
          />

          <ResourcesSection resources={resources} />
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Report generated by NxtWave Employability Assessment Platform
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Confidential – For authorized hiring partners only
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
