"use client";

import { NavLink } from "@opal/navigation";
import { useTranslations } from "next-intl";
import { SvgOnyxLogo } from "@opal/logos";
import { useSettings } from "@/lib/settings/hooks";
import { Text } from "@opal/components";
import AuthBackdrop from "@/components/auth/AuthBackdrop";

export default function AuthFlowContainer({
  children,
  authState,
  footerContent,
}: {
  children: React.ReactNode;
  authState?: "signup" | "login" | "join";
  footerContent?: React.ReactNode;
}) {
  const t = useTranslations("auth.flowContainer");
  const { appName, logoUrl } = useSettings();
  return (
    <div className="min-h-screen grid lg:grid-cols-[5fr_6fr] bg-background">
      <AuthBackdrop />
      <div className="flex flex-col justify-between px-6 py-10 sm:px-16">
        <div className="flex items-center">
          {logoUrl ? (
            <div
              className="aspect-square rounded-full overflow-hidden relative"
              style={{ height: 40 }}
            >
              <img
                alt={t("logo.alt")}
                src={logoUrl}
                className="object-cover object-center w-full h-full"
              />
            </div>
          ) : (
            <SvgOnyxLogo size={40} />
          )}
        </div>
        <div className="w-full max-w-sm self-center py-12">{children}</div>
        <div className="border-t border-border-01 pt-5 text-sm text-text-03 mainUiBody">
          {authState === "login" &&
            (footerContent ?? (
              <>
                <Text font="main-ui-body" color="text-03">
                  {t("signupPrompt.text", { appName })}
                </Text>{" "}
                <NavLink
                  href="/auth/signup"
                  className="text-text-05 mainUiAction underline transition-colors duration-200"
                >
                  {t("createAccountLink.label")}
                </NavLink>
              </>
            ))}
          {authState === "signup" && (
            <>
              {t("signinPrompt.text")}{" "}
              <NavLink
                href="/auth/login?autoRedirectToSignup=false"
                className="text-text-05 mainUiAction underline transition-colors duration-200"
              >
                {t("signInLink.label")}
              </NavLink>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
