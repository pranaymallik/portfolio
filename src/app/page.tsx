import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Nav />

      <section className="px-8 py-16 max-w-3xl">
        <div className="flex gap-6 items-start mb-12">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">About Me</h1>
            <p className="text-muted text-xs leading-relaxed">
              My name is Pranay, and I am a recent UC Berkeley Computer Science
              Alum, and current Software Development Engineer at Amazon Web
              Services. Passionate about financial, prediction, and sports
              markets &amp; trading and designing platforms &amp; services. Love
              to lift and play golf in my free time. Feel free to reach out to
              pranaymallik[at]berkeley[dot]edu.
            </p>
          </div>
          <img
            src="/profile.jpg"
            alt="Pranay Mallik"
            className="w-32 h-32 rounded-lg object-cover shrink-0"
          />
        </div>

        <h1 className="text-4xl font-bold mb-4">Education</h1>
        <div className="space-y-6 mb-12">
          <div>
            <div className="flex gap-3 items-start mb-2">
              <img
                src="/logos/uc-berkeley.svg"
                alt="UC Berkeley seal"
                className="w-9 h-9 mt-0.5 shrink-0"
              />
              <div>
                <h2 className="font-bold text-foreground text-base mb-0.5">
                  University of California, Berkeley
                </h2>
                <p className="text-sm text-foreground/80">
                  B.A. Computer Science · 3.6 GPA · 2023–2026
                </p>
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Structure and Interpretation of Computer Programs, Data Structures
              and Algorithms, Introduction to Probability and Statistics, Linear
              Algebra and Differential Equations, Principles and Techniques of
              Data Science, Discrete Mathematics and Probability Theory,
              Introduction to Robotics, Introduction to Artificial Intelligence,
              Economic Models, Computer Architecture, Introduction to User
              Interface and Design, Computer Security, Financial Accounting,
              Introduction to Finance, Personal Finance.
            </p>
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-4">Experience</h1>
        <div className="space-y-6">
          <div>
            <div className="flex gap-3 items-start mb-2">
              <img
                src="/logos/aws.png"
                alt="Amazon Web Services"
                className="w-9 h-9 mt-0.5 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-bold text-foreground text-base mb-0.5">
                  Amazon Web Services — EC2 TimeSync
                </h2>
                <p className="text-sm text-foreground/80">
                  Software Development Engineer | Arlington, Virginia | June 2026 – Present
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted leading-relaxed">
                Part of EC2 TimeSync, which owns services for monitoring PTA/FHI
                across the control plane and data plane, as well as software that
                runs on EC2 droplets — all to deliver satellite time to every
                single EC2 instance worldwide (super fast and highly accurate!!!).
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Cool projects include open-source tooling to replace chrony as an
                NTP daemon (
                <a
                  href="https://github.com/aws/clock-bound"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground transition-colors"
                >
                  ClockBound 3.0
                </a>
                ), and delivering precision time (down to microseconds!!!!!) via{" "}
                <a
                  href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/set-time.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground transition-colors"
                >
                  Amazon Time Sync
                </a>
                .
              </p>
            </div>
          </div>

          <div>
            <div className="flex gap-3 items-start mb-2">
              <img
                src="/logos/aws.png"
                alt="Amazon Web Services"
                className="w-9 h-9 mt-0.5 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-bold text-foreground text-base mb-0.5">
                  Amazon Web Services — EC2 Nitro
                </h2>
                <p className="text-sm text-foreground/80">
                  Software Development Engineer Intern | Arlington, Virginia | May 2025 – August 2025
                </p>
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Part of the EC2 Nitro team optimizing memory and compute for
              burstable (T/Flex) EC2 instances. Focused on automating the team&apos;s
              hardware qualification review and results evaluation — building
              scalable analysis on EC2, S3, DynamoDB, and CloudWatch that cut
              manual review of 40+ hours of test data and saves 250+ hours of
              review time per year — so new hardware types can be delivered to
              customers well-tested.
            </p>
          </div>

          <div>
            <div className="flex gap-3 items-start mb-2">
              <img
                src="/logos/intuit.avif"
                alt="Intuit"
                className="w-9 h-9 mt-0.5 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-bold text-foreground text-base mb-0.5">
                  Intuit, Inc.
                </h2>
                <p className="text-sm text-foreground/80">
                  Software Engineer Intern | Mountain View, California | May 2024 – August 2024
                </p>
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              12-week summer internship on the Identity-c360 team, optimizing and
              customizing GraphQL lookups for Customer Data Cloud, an internal
              customer data lookup tool. Engineered sorting for result datasets
              of 1000+ queries, implemented constant-time filtering with DynamoDB
              across customer metrics, and built unit and Karate API test suites
              to validate memory efficiency and performance before production
              deployment.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
