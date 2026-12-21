import { redirect } from "@opal/navigation";
import { getCurrentUserSS } from "@/lib/users/svcSS";
import { fetchStandardSettingsSS } from "@/lib/settings/svcSS";
import LandingPage from "@/sections/landing/LandingPage";

export default async function Page() {
  const [user, settings] = await Promise.all([
    getCurrentUserSS(),
    fetchStandardSettingsSS(),
  ]);

  // The app decides where a signed-in visitor, an anonymous visitor, or a
  // visitor that we cannot identify goes. Only a signed-out visitor sees the
  // landing page.
  const signedIn = !!user && user.is_active && !user.is_anonymous_user;
  if (!settings || settings.anonymous_user_enabled || signedIn) {
    redirect("/app");
  }

  return <LandingPage />;
}
