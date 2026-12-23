import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return { title: `${t.footer.terms} | RepAI`, alternates: { canonical: `/${locale}/terms` } };
}

export default async function TermsPage() {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const email = site.contactEmail;

  return (
    <LegalPage t={t} locale={locale} title={t.footer.terms}>
      <p>
        These terms govern your use of the RepAI: AI Gym Log &amp; Tracker app (the &ldquo;App&rdquo;) and this website, provided by{" "}
        {site.developer} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the App or the website you agree to these terms.
      </p>

      <h2>1. Not medical advice</h2>
      <p>
        RepAI is a training log and coaching tool. It does not provide medical advice, diagnosis or treatment. Talk to a doctor before
        starting a new exercise or nutrition program, especially if you have an injury or health condition. Stop exercising and seek help if
        you feel pain, dizziness or shortness of breath. You train at your own risk.
      </p>

      <h2>2. AI features</h2>
      <p>
        AI coaching, crew messages, training plans and Workout Aura cards are generated automatically from your data and may be inaccurate, incomplete or
        unsuitable for you. Use your own judgment and do not rely on AI output as professional advice. Workout Aura&rsquo;s
        &ldquo;roast&rdquo; personas are meant as humour.
      </p>
      <p>
        You can also send the AI voice messages and photos. It can mishear a recording or misread a photo, for example of a machine, a meal
        or your form, so check anything important yourself. Don&rsquo;t use photos to get an injury or a medical condition assessed. AI
        features, including voice messages and photos, have daily limits, which we may change.
      </p>
      <p>
        The crew members are AI characters, not real people, and the stories they tell about each other are fiction. If one of their messages
        is offensive, harmful or wrong, press and hold it in the App and choose &ldquo;Report message&rdquo;. We review reports and use them to
        improve the characters.
      </p>

      <h2>3. Accounts</h2>
      <p>
        Some features need an account. You are responsible for keeping access to your email secure and for activity on your account. You
        must be at least 13 years old (16 in the EU) to create an account.
      </p>

      <h2>4. Purchases and subscriptions</h2>
      <ul>
        <li>The workout log features of the App are free. No payment details are needed to use them.</li>
        <li>The AI Coach plan is a subscription that renews automatically until you cancel it in Google Play.</li>
        <li>
          New AI Coach subscribers may get a free trial, shown in the App before you subscribe. If you don&rsquo;t cancel in Google Play
          before the trial ends, the subscription starts and you are charged. Google Play decides who is eligible for a trial.
        </li>
        <li>
          Payments are handled by Google Play under its terms. Prices are shown in the App before you buy. Refunds follow Google Play&rsquo;s
          refund policy.
        </li>
        <li>Deleting your account does not cancel a subscription. Cancel it in Google Play first.</li>
        <li>We may change features or prices in the future. Price changes to an active subscription follow Google Play&rsquo;s rules.</li>
      </ul>

      <h2>5. Your content</h2>
      <p>
        You own the workouts, notes, messages, voice recordings, photos and other data you add. You give us permission to store and process it only to provide and improve
        RepAI, as described in our <a href={`/${locale}/privacy`}>Privacy Policy</a>. If you share a Workout Aura card or other content
        outside the App, you are responsible for that sharing.
      </p>

      <h2>6. Acceptable use</h2>
      <p>Don&rsquo;t misuse RepAI. In particular, don&rsquo;t:</p>
      <ul>
        <li>try to access other users&rsquo; data or interfere with the service;</li>
        <li>
          send photos or messages that are sexual, violent, hateful or illegal, or photos or recordings of other people without their
          permission. We check photos automatically and may refuse them;
        </li>
        <li>abuse AI features, for example by automating requests or trying to get around usage limits;</li>
        <li>use the App or the waitlist to spam people or create fake referrals;</li>
        <li>copy, reverse engineer or resell the App, except where the law allows it.</li>
      </ul>
      <p>We may suspend accounts or remove waitlist entries that break these rules.</p>

      <h2>7. The waitlist</h2>
      <p>
        Joining the waitlist is free and does not guarantee access by a specific date. Waitlist positions and referral bonuses are a fun way
        to decide who we invite first; they have no cash value and we may adjust them to prevent abuse.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        RepAI, its logo, design and software belong to us or our licensors. These terms give you a personal, non-transferable licence to use
        the App on devices you own or control.
      </p>

      <h2>9. Disclaimers</h2>
      <p>
        RepAI is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we make no warranties, express
        or implied, including that the service will be uninterrupted or error-free.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect, incidental or consequential damages, or for injuries resulting from
        exercise. Our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing in these
        terms limits rights you have under consumer protection laws that cannot be waived.
      </p>

      <h2>11. Ending use</h2>
      <p>
        You can stop using RepAI and delete your account at any time. We may stop providing all or part of the service, with reasonable
        notice where possible.
      </p>

      <h2>12. Changes</h2>
      <p>
        We may update these terms. We will change the date at the top and, for significant changes, tell you in the App or by email.
        Continuing to use RepAI after changes means you accept them.
      </p>

      <h2>13. Contact</h2>
      <p>
        {site.developer} · <a href={`mailto:${email}`}>{email}</a>
      </p>
    </LegalPage>
  );
}
