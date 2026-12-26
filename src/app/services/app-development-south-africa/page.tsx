import { ServiceLanding, landingMetadata } from "@/components/marketing/ServiceLanding";
import { getLandingPage } from "@/lib/data/landing-pages";

const page = getLandingPage("app-development-south-africa")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <ServiceLanding page={page} />;
}
