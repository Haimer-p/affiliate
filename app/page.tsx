import LandingPage from "@/components/LandingPage";
import { getConfig } from "@/lib/config";

export default function Home() {
  const config = getConfig();

  return <LandingPage config={config} />;
}
