import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return { title: `${t.footer.deleteAccount} | RepAI`, alternates: { canonical: `/${locale}/delete-account` } };
}

/** Google Play's account deletion requirement: a public page that explains how to delete an account and its data. */
export default async function DeleteAccountPage() {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const email = site.contactEmail;
  const subject = encodeURIComponent("Delete my RepAI account");

  return (
    <LegalPage t={t} locale={locale} title={t.footer.deleteAccount}>
      <p>
        This page explains how to delete your account in <strong>RepAI: AI Gym Log &amp; Tracker</strong>, developed by{" "}
        <strong>{site.developer}</strong>, and what happens to your data.
      </p>

      <h2>Delete your account in the app</h2>
      <ol>
        <li>Open RepAI and go to the <strong>Settings</strong> tab.</li>
        <li>
          Tap <strong>Delete Account</strong>.
        </li>
        <li>Confirm. Your account and data are deleted right away.</li>
      </ol>
      <p>
        <strong>Have an AI Coach subscription?</strong> Deleting your account does not cancel it. Cancel it first in the Google Play Store:{" "}
        <em>Profile → Payments &amp; subscriptions → Subscriptions → RepAI → Cancel</em>.
      </p>

      <h2>No longer have the app?</h2>
      <p>
        Email <a href={`mailto:${email}?subject=${subject}`}>{email}</a> from the email address you use to sign in, with the subject
        &ldquo;Delete my RepAI account&rdquo;. We will confirm the request and delete your account and data within 30 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your account and sign-in email address.</li>
        <li>Your profile: name, date of birth, gender, weight, height, body fat, goal and training preferences, including any injuries you noted.</li>
        <li>All cloud data: workouts, exercises, sets, notes, personal records, body measurements, custom exercises and training plans.</li>
        <li>Your chats with the AI characters, including photos you sent, your crew settings and points, and copies of any messages you reported.</li>
        <li>Coach reminder settings, push tokens and AI usage records.</li>
        <li>Workout data stored on the device you delete from.</li>
      </ul>

      <h2>What may be kept</h2>
      <ul>
        <li>
          Purchase and subscription records held by Google Play and RevenueCat, which they keep as required for accounting, tax and fraud
          prevention.
        </li>
        <li>Backups are overwritten in the normal course of operation and are not used to restore deleted accounts.</li>
      </ul>

      <h2>Remove yourself from the waitlist</h2>
      <p>
        Email <a href={`mailto:${email}?subject=${encodeURIComponent("Remove me from the RepAI waitlist")}`}>{email}</a> from the address you
        signed up with and we will delete your waitlist entry.
      </p>
    </LegalPage>
  );
}
