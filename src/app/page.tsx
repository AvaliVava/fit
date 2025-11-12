import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative py-20 flex-grow bg-gradient-to-b from-soft-cream via-soft-white to-soft-beige">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
            {/* Decorative Background Blobs */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-soft-blush/40 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/2 right-0 w-80 h-80 bg-soft-rose/30 rounded-full blur-3xl" />

            {/* LEFT SIDE CONTENT */}
            <div className="lg:col-span-7 space-y-8 relative z-10">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                <div>
                  <span className="text-primary">Personalized Fitness</span>
                </div>
                <div className="pt-2">
                  <span className="text-foreground">Guided by</span>{" "}
                  <span className="text-primary">Smart AI</span>
                </div>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Experience a gentler approach to health — our AI companion
                designs balanced, effective routines made just for you.
              </p>

              {/* STATS SECTION */}
              <div className="flex items-center gap-10 py-6">
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl font-semibold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="h-10 w-px bg-border"></div>
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl font-semibold text-primary">3 min</div>
                  <div className="text-sm text-muted-foreground">Quick Setup</div>
                </div>
                <div className="h-10 w-px bg-border"></div>
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl font-semibold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Personalized</div>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-primary hover:bg-soft-rose text-primary-foreground px-8 py-6 text-lg font-medium rounded-2xl shadow-md hover:shadow-lg transition-all"
                >
                  <Link href={"/generate-program"} className="flex items-center">
                    Start My Plan
                    <ArrowRightIcon className="ml-2 size-5" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-border text-foreground bg-white/70 hover:bg-soft-blush/50 px-8 py-6 text-lg font-medium rounded-2xl transition-all"
                >
                  <Link href={"/about"}>Learn More</Link>
                </Button>
              </div>
            </div>

            {/* RIGHT SIDE CONTENT (Hero Image) */}
            <div className="lg:col-span-5 relative z-10 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-[2rem] overflow-hidden shadow-xl">
                <img
                  src="/hero-ai3.png"
                  alt="AI Fitness Assistant"
                  className="size-full object-cover object-center rounded-[2rem]"
                />

                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>

              {/* Soft glow circle behind image */}
              <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-soft-rose/40 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="py-16 bg-soft-cream border-t border-border">
        <div className="container mx-auto px-6 text-center space-y-10">
          <h2 className="text-3xl font-semibold text-foreground">
            Designed for Balance & Wellness
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Every fitness plan adapts to your lifestyle, preferences, and pace.
            Let AI guide you gently — no pressure, only progress.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10">
            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-border">
              <h3 className="text-xl font-semibold text-primary mb-2">
                Personalized Routines
              </h3>
              <p className="text-muted-foreground">
                AI builds your plan around your daily schedule and comfort level.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-border">
              <h3 className="text-xl font-semibold text-primary mb-2">
                Gentle Guidance
              </h3>
              <p className="text-muted-foreground">
                Encouraging feedback and realistic goals — no harsh tracking.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-border">
              <h3 className="text-xl font-semibold text-primary mb-2">
                Mindful Progress
              </h3>
              <p className="text-muted-foreground">
                Track improvement with positive visuals and soft color cues.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

