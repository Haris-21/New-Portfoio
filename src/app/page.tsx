import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { BackToTop } from "@/components/shared/back-to-top";
import { CommandPalette } from "@/components/shared/command-palette";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { Certifications } from "@/components/sections/certifications";
import { Blog } from "@/components/sections/blog";
import { Contact } from "@/components/sections/contact";
import { getPortfolioData } from "@/lib/portfolio-data";

// Always fetch fresh content — this page reads from the database, and an
// admin edit should be visible on next load, not stuck behind a stale
// build-time cache. Individual admin mutations also call revalidatePath("/")
// so this is belt-and-suspenders for correctness over raw speed.
export const revalidate = 0;

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <>
      <LoadingScreen initials={data.personal.initials} />
      <CustomCursor />
      <ScrollProgress />
      <Navbar nav={data.nav} name={data.personal.initials} />
      <main>
        <Hero personal={data.personal} />
        <About
          personal={data.personal}
          stats={data.stats}
          timeline={data.timeline}
          funFacts={data.funFacts}
        />
        <Services services={data.services} />
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Projects projects={data.projects} />
        <Testimonials testimonials={data.testimonials} />
        <Certifications certifications={data.certifications} />
        <Blog blogPosts={data.blogPosts} />
        <Contact personal={data.personal} />
      </main>
      <Footer personal={data.personal} nav={data.nav} />
      <BackToTop />
      <CommandPalette nav={data.nav} personal={data.personal} projects={data.projects} />
    </>
  );
}
