import profile from "@/data/profile-data.json";
import { HomePage } from "@/components/home-page";

export default function Page() {
  return <HomePage profile={profile} />;
}
