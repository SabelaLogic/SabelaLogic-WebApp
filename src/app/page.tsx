import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { HomeGallery } from "@/components/studio/HomeGallery";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <Nav />
      <main id="main-content">
        <HomeGallery />
      </main>
      <Footer />
    </div>
  );
}
