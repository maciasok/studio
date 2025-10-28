import Header from "@/components/landing/header";
import Hero from "@/components/landing/hero";
import ProjectGallery from "@/components/landing/project-gallery";
import Contact from "@/components/landing/contact";
import Footer from "@/components/landing/footer";
import ParallaxBackground from "@/components/landing/parallax-background";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProjectGallery />
        <Contact />
      </main>
      <Footer />
      <ParallaxBackground />
    </div>
  );
}
