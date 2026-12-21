"use client";

import { Button, Text } from "@opal/components";
import { SvgOnyxLogoWordmark } from "@opal/logos";
import { Section } from "@opal/layouts";
import { useNavigation } from "@opal/navigation";
import { useTranslations } from "next-intl";
import { useSettings } from "@/lib/settings/hooks";
import LandingArt from "@/sections/landing/LandingArt";

const JOBS = ["update", "reply", "onboard", "review"] as const;

export default function LandingPage() {
  const t = useTranslations("landing");
  const { appName } = useSettings();
  const navigation = useNavigation();
  const signIn = navigation.linkTo("/auth/login");
  const signUp = navigation.linkTo("/auth/signup");

  return (
    <article className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <SvgOnyxLogoWordmark size={32} />
        <nav className="flex items-center gap-2">
          <Button prominence="tertiary" {...signIn}>
            {t("nav.signIn")}
          </Button>
          <Button {...signUp}>{t("nav.createAccount")}</Button>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-24 pt-12 lg:grid-cols-[6fr_5fr] lg:pt-20">
          <Section
            alignItems="start"
            justifyContent="start"
            gap={6}
            height="auto"
          >
            <Text font="secondary-action" color="text-03">
              {t("hero.eyebrow")}
            </Text>
            <h1 className="text-5xl font-medium leading-[1.1] tracking-tight text-text-05 sm:text-6xl">
              {t("hero.title")}
            </h1>
            <p className="max-w-xl text-lg text-text-03">
              {t("hero.subtitle")}
            </p>
            <Section
              flexDirection="row"
              justifyContent="start"
              gap={3}
              wrap
              height="auto"
              padding={[2, 0, 0, 0]}
            >
              <Button size="lg" {...signUp}>
                {t("hero.cta")}
              </Button>
              <Button size="lg" prominence="secondary" {...signIn}>
                {t("hero.secondaryCta")}
              </Button>
            </Section>
          </Section>
          <LandingArt question={t("mock.question")} answer={t("mock.answer")} />
        </section>

        <section className="border-y border-border-01 bg-background-tint-01">
          <div className="mx-auto w-full max-w-6xl px-6 pb-2 pt-16">
            <Text as="p" font="heading-section" color="text-05">
              {t("jobs.heading")}
            </Text>
          </div>
          <ul className="mx-auto grid w-full max-w-6xl gap-px bg-border-01 sm:grid-cols-2 lg:grid-cols-4">
            {JOBS.map((job, index) => (
              <li key={job} className="bg-background-tint-01 p-8">
                <Section
                  alignItems="start"
                  justifyContent="start"
                  gap={3}
                  height="auto"
                >
                  <span className="text-sm font-semibold text-theme-primary-05">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Text as="p" font="heading-section" color="text-05">
                    {t(`jobs.${job}.title`)}
                  </Text>
                  <Text as="p" font="main-ui-body" color="text-03">
                    {t(`jobs.${job}.description`)}
                  </Text>
                </Section>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-background-neutral-02 text-text-05">
          <div className="mx-auto w-full max-w-6xl px-6 py-24">
            <Section
              flexDirection="row"
              justifyContent="between"
              gap={8}
              wrap
              height="auto"
            >
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                {t("cta.title")}
              </h2>
              <Button size="lg" {...signUp}>
                {t("cta.button")}
              </Button>
            </Section>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-8">
        <Text font="secondary-body" color="text-03">
          {t("footer.copyright", {
            year: new Date().getFullYear(),
            appName,
          })}
        </Text>
      </footer>
    </article>
  );
}
