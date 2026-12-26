import { ServiceLanding, landingMetadata } from "@/components/marketing/ServiceLanding";
import { getLandingPage } from "@/lib/data/landing-pages";

const page = getLandingPage("web-development-bloemfontein")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <ServiceLanding page={page} />;
}
