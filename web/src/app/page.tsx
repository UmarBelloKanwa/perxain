import { redirect } from "@opal/navigation";
import { getCurrentUserSS } from "@/lib/users/svcSS";
import { fetchStandardSettingsSS } from "@/lib/settings/svcSS";
import LandingPage from "@/sections/landing/LandingPage";

export default async function Page() {
  const [user, settings] = await Promise.all([
    getCurrentUserSS(),
    fetchStandardSettingsSS(),
  ]);

  // The backend refuses the settings request from a signed-out visitor, so
  // missing settings are normal here. They do not mean the visitor must go to
  // the app. Only a signed-out visitor sees the landing page.
  const signedIn = !!user && user.is_active && !user.is_anonymous_user;
  if (settings?.anonymous_user_enabled || signedIn) {
    redirect("/app");
  }

  return <LandingPage />;
}
