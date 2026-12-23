import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return { title: `${t.footer.privacy} | RepAI`, alternates: { canonical: `/${locale}/privacy` } };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const email = site.contactEmail;

  return (
    <LegalPage t={t} locale={locale} title={t.footer.privacy}>
      <p>
        This policy explains what information {site.developer} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through the RepAI: AI Gym Log &amp;
        Tracker app (the &ldquo;App&rdquo;) and this website, how we use it, and the choices you have. If you have questions, email{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>1. The short version</h2>
      <ul>
        <li>You can use the App without an account. In that case your workouts stay on your phone and we never receive them.</li>
        <li>If you create an account for AI features and cloud sync, we store your training data so we can sync it and coach you.</li>
        <li>We do not sell your personal data, and we do not show ads.</li>
        <li>You can delete your account and all its cloud data from inside the App at any time.</li>
      </ul>

      <h2>2. Information we collect</h2>
      <h3>Using the App without an account</h3>
      <p>
        Workouts, exercises, sets, records, body stats and settings are stored locally on your device. They are not sent to us. If you
        uninstall the App, this local data is removed with it.
      </p>
      <h3>Using the App with an account</h3>
      <ul>
        <li>
          <strong>Account details:</strong> your email address, used to sign you in with a one-time code.
        </li>
        <li>
          <strong>Profile details you choose to add:</strong> name, date of birth, gender, weight, height, body fat and fitness goal.
        </li>
        <li>
          <strong>Training preferences you choose to add:</strong> your experience, training days, session length, equipment, and any
          injuries or limitations you write down, so the AI can plan around them. Injuries are health information: only add what you want
          the AI to know. You can change or remove it at any time.
        </li>
        <li>
          <strong>Training data:</strong> workouts, exercises, sets (weight, reps, RPE), notes, energy ratings, personal records, body
          measurements, custom exercises and training plans.
        </li>
        <li>
          <strong>Crew chats:</strong> the messages you exchange with the AI characters, so your chats are there on all your devices and
          the characters can remember them. We also store your crew settings, points and unlocked characters, when you were last active, and
          your time zone and language, so messages arrive at a sensible time.
        </li>
        <li>
          <strong>Voice messages:</strong> if you record one for the AI, the recording is turned into text and then discarded: we never
          store it, and the App deletes it from your phone. The text is kept like any other message. The App uses the microphone only while
          you record.
        </li>
        <li>
          <strong>Photos you send to the AI:</strong> only the photos you take or choose for a message. The App makes a smaller copy without
          the original&rsquo;s metadata (such as where it was taken). Photos sent in a crew chat are stored with that chat, along with a
          short AI-written description so the characters can refer back to them. Photos sent to the coach on the workout screen are not
          stored on our servers.
        </li>
        <li>
          <strong>Reported messages:</strong> if you report a message from an AI character, we keep a copy of that message, linked to your
          account, so we can review it.
        </li>
        <li>
          <strong>AI usage:</strong> the number of AI requests you make, so we can apply fair-use limits.
        </li>
        <li>
          <strong>Notifications:</strong> if you turn on coach reminders, your device&rsquo;s push token, time zone, language and preferred
          reminder time.
        </li>
      </ul>
      <h3>Usage statistics</h3>
      <p>
        To learn which features help and where new users come from, the App sends usage statistics to Google Analytics for Firebase:
        which screens are opened; counts such as how many workouts were finished and how many sets and personal records they had;
        whether a free trial or subscription was started; the answer to the one-time &ldquo;How did you hear about RepAI?&rdquo; question;
        and the link or store campaign that led to the install. They come with a random app-instance ID, basic device information (model,
        system version, language) and an approximate country based on your IP address. They never include what you lifted, your notes,
        your name or your email, and we do not collect your advertising ID. You can turn usage statistics off at any time in{" "}
        <em>Settings → Share usage statistics</em>.
      </p>
      <h3>Purchases</h3>
      <p>
        Purchases and subscriptions are processed by Google Play. We never see your card or payment details. Our purchase provider,
        RevenueCat, receives an app user ID, your purchase history and status, and basic device and app information, so the App knows which
        features to unlock. It may work out your country from your IP address. This also applies if you use the App without an account.
      </p>
      <h3>This website and the waitlist</h3>
      <p>
        If you join the waitlist we collect your email address, the type of phone you selected, your language, your referral code, the
        code of the person who referred you (if any) and the campaign that brought you (for example a <code>utm_source</code> value). The
        website stores your waitlist spot in your browser&rsquo;s local storage so it can show it to you again. We do not use advertising
        cookies.
      </p>

      <h2>3. How we use information</h2>
      <ul>
        <li>To provide the App&rsquo;s features, including syncing and backing up your data across devices.</li>
        <li>To generate AI coaching, crew messages, training plans and Workout Aura cards based on your own training data and chats.</li>
        <li>To review reported AI messages and make the AI characters safer and more accurate.</li>
        <li>To send sign-in codes, coach reminders and crew messages (you can turn them off in the App), and waitlist emails (your spot, and a message when RepAI launches).</li>
        <li>To prevent abuse, apply usage limits and keep the service secure.</li>
        <li>To understand, in aggregate, which channels bring people to the waitlist.</li>
      </ul>

      <h2>4. AI processing</h2>
      <p>
        When you use AI features, the message you write, recent messages from your crew chats and the parts of your training data needed to
        answer it (for example recent workouts, records, body stats, your goal and any injuries you noted) are sent to OpenAI to generate a reply. The same happens
        when an AI character writes to you first. Voice recordings are sent to OpenAI to turn them into text, and photos are sent to OpenAI
        to check that they are appropriate and to answer you. OpenAI processes this data on our behalf under its API terms. Please don&rsquo;t
        send photos of other people without their permission. AI output can be wrong; see our <a href={`/${locale}/terms`}>Terms of Service</a>.
      </p>

      <h2>5. Service providers</h2>
      <p>We share information only with providers that help us run RepAI, and only as needed for their service:</p>
      <ul>
        <li>
          <strong>Convex</strong>: database and backend for accounts, sync and the waitlist (hosted in the EU).
        </li>
        <li>
          <strong>OpenAI</strong>: AI coaching, plans and Workout Aura, including voice messages and photos you send.
        </li>
        <li>
          <strong>Resend</strong>: delivery of sign-in codes and waitlist emails.
        </li>
        <li>
          <strong>RevenueCat</strong> and <strong>Google Play</strong>: purchases and subscriptions.
        </li>
        <li>
          <strong>Expo</strong> and <strong>Firebase Cloud Messaging</strong>: delivery of push notifications.
        </li>
        <li>
          <strong>Google Analytics for Firebase</strong>: usage statistics (see &ldquo;Usage statistics&rdquo; above).
        </li>
        <li>
          <strong>Our website host</strong>: serving this website.
        </li>
      </ul>
      <p>We may also disclose information if required by law, or to protect the rights and safety of our users or the public.</p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Account and training data: until you delete your account.</li>
        <li>Crew chats, including photos: until you clear the chat in the App or delete your account.</li>
        <li>Voice recordings: not kept. They are discarded once they have been turned into text.</li>
        <li>
          Messages and photos sent to OpenAI for an answer: OpenAI may keep them for up to 30 days to check for abuse, or longer if the law
          requires it or a photo is flagged as illegal. It does not use them to train its models.
        </li>
        <li>Copies of messages you reported: until you delete your account.</li>
        <li>Waitlist data: until RepAI has launched and we no longer need it for launch communications, or until you ask us to remove it.</li>
        <li>Purchase records: as long as Google Play and RevenueCat require for accounting and legal purposes.</li>
        <li>Usage statistics: up to 14 months, then deleted by Google Analytics.</li>
      </ul>

      <h2>7. Your choices and rights</h2>
      <ul>
        <li>
          <strong>Delete your account:</strong> in the App, go to <em>Settings → Delete Account</em>. This permanently deletes your account
          and its data on the device and in the cloud. See <a href={`/${locale}/delete-account`}>how to delete your account</a> for other
          options.
        </li>
        <li>
          <strong>Export your data:</strong> you can export all sets to CSV from the App.
        </li>
        <li>
          <strong>Turn off usage statistics:</strong> in the App, go to <em>Settings → Share usage statistics</em>.
        </li>
        <li>
          <strong>Leave the waitlist, or ask for access, correction or deletion:</strong> email <a href={`mailto:${email}`}>{email}</a>.
        </li>
      </ul>
      <p>
        Depending on where you live (for example in the EU, UK or California), you may have additional rights, such as the right to object
        to processing or to complain to your data protection authority. We will respond to requests within 30 days.
      </p>

      <h2>8. Security</h2>
      <p>
        Data is encrypted in transit (HTTPS) and access to our systems is restricted. No method of storage or transmission is completely
        secure, but we work to protect your information.
      </p>

      <h2>9. Children</h2>
      <p>
        RepAI is not directed to children under 13 (or under 16 in the EU). We do not knowingly collect their personal data. If you believe
        a child has given us data, contact us and we will delete it.
      </p>

      <h2>10. International transfers</h2>
      <p>
        Our providers may process data outside your country, including in the United States and the European Union. Where required, we rely
        on appropriate safeguards such as standard contractual clauses.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may update this policy. We will change the date at the top and, for significant changes, tell you in the App or by email.
      </p>

      <h2>12. Contact</h2>
      <p>
        {site.developer} · <a href={`mailto:${email}`}>{email}</a>
      </p>
    </LegalPage>
  );
}
