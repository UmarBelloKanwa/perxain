"use client";

import { Button, Text } from "@opal/components";
import { SvgOnyxLogoWordmark } from "@opal/logos";
import { Section } from "@opal/layouts";
import { useNavigation } from "@opal/navigation";
import { useTranslations } from "next-intl";
import { useSettings } from "@/lib/settings/hooks";
import LandingArt from "@/sections/landing/LandingArt";

const CONTACT_EMAIL = "umar@perxain.com";
const JOBS = ["update", "reply", "onboard", "review"] as const;
const STEPS = ["describe", "context", "result"] as const;
const TEAMS = ["support", "operations", "people", "leadership"] as const;
const TRUST = ["server", "models", "access", "files"] as const;
const LANGUAGES = [
  "English",
  "Deutsch",
  "Español",
  "Français",
  "Português",
  "日本語",
  "한국어",
  "中文",
  "العربية",
] as const;
const FAQ = ["what", "data", "access", "files"] as const;

export default function LandingPage() {
  const t = useTranslations("landing");
  const { appName } = useSettings();
  const navigation = useNavigation();
  const signIn = navigation.linkTo("/auth/login");
  const signUp = navigation.linkTo("/auth/signup");

  return (
    <article className="min-h-screen">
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

        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <Text as="p" font="heading-section" color="text-05">
            {t("how.heading")}
          </Text>
          <ol className="mt-8 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step}>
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
                    {t(`how.steps.${step}.title`)}
                  </Text>
                  <Text as="p" font="main-ui-body" color="text-03">
                    {t(`how.steps.${step}.description`)}
                  </Text>
                </Section>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-border-01">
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

        <section className="mx-auto w-full max-w-6xl px-6 py-24">
          <Text as="p" font="heading-section" color="text-05">
            {t("teams.heading")}
          </Text>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEAMS.map((team) => (
              <li
                key={team}
                className="rounded-16 border border-border-01 bg-background-tint-00 p-6"
              >
                <Section
                  alignItems="start"
                  justifyContent="start"
                  gap={2}
                  height="auto"
                >
                  <Text as="p" font="heading-section" color="text-05">
                    {t(`teams.${team}.title`)}
                  </Text>
                  <Text as="p" font="main-ui-body" color="text-03">
                    {t(`teams.${team}.description`)}
                  </Text>
                </Section>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-border-01 bg-background-neutral-02">
          <div className="mx-auto w-full max-w-6xl px-6 py-24">
            <Text as="p" font="heading-section" color="text-05">
              {t("trust.heading")}
            </Text>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST.map((item) => (
                <li key={item}>
                  <Section
                    alignItems="start"
                    justifyContent="start"
                    gap={2}
                    height="auto"
                  >
                    <Text as="p" font="heading-section" color="text-05">
                      {t(`trust.${item}.title`)}
                    </Text>
                    <Text as="p" font="main-ui-body" color="text-03">
                      {t(`trust.${item}.description`)}
                    </Text>
                  </Section>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <Text as="p" font="heading-section" color="text-05">
            {t("more.heading")}
          </Text>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            <li className="rounded-16 border border-border-01 bg-background-tint-00 p-8">
              <Section
                alignItems="start"
                justifyContent="start"
                gap={3}
                height="auto"
              >
                <Text as="p" font="heading-section" color="text-05">
                  {t("more.agents.title")}
                </Text>
                <Text as="p" font="main-ui-body" color="text-03">
                  {t("more.agents.description")}
                </Text>
              </Section>
            </li>
            <li className="rounded-16 border border-border-01 bg-background-tint-00 p-8">
              <Section
                alignItems="start"
                justifyContent="start"
                gap={3}
                height="auto"
              >
                <Text as="p" font="heading-section" color="text-05">
                  {t("more.languages.title")}
                </Text>
                <Text as="p" font="main-ui-body" color="text-03">
                  {t("more.languages.description")}
                </Text>
                <ul className="flex flex-wrap gap-2">
                  {LANGUAGES.map((language) => (
                    <li
                      key={language}
                      className="rounded-full border border-border-01 px-3 py-1 text-sm text-text-04"
                    >
                      {language}
                    </li>
                  ))}
                </ul>
              </Section>
            </li>
          </ul>
        </section>

        <section className="mx-auto w-full max-w-3xl px-6 py-24">
          <Text as="p" font="heading-section" color="text-05">
            {t("faq.heading")}
          </Text>
          <div className="mt-6 divide-y divide-border-01 border-y border-border-01">
            {FAQ.map((item) => (
              <details key={item} className="group py-5">
                <summary className="cursor-pointer list-none text-lg font-medium text-text-05">
                  {t(`faq.${item}.question`)}
                </summary>
                <p className="mt-3 text-text-03">{t(`faq.${item}.answer`)}</p>
              </details>
            ))}
          </div>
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

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <Text font="secondary-body" color="text-03">
          {t("footer.copyright", {
            year: new Date().getFullYear(),
            appName,
          })}
        </Text>
        <Button
          prominence="tertiary"
          size="sm"
          href={`mailto:${CONTACT_EMAIL}`}
        >
          {t("footer.contact")}
        </Button>
      </footer>
    </article>
  );
}
