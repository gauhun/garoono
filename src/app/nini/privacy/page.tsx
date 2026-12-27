import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Nini Privacy Policy · Garoono",
  description: "What the Nini baby photo app collects, why, who gets it and how to delete it.",
  alternates: { canonical: "/nini/privacy/" },
};

export default function NiniPrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="28 Dec 2026">
      <p>
        Baby Photoshoot at Home: Nini (&quot;Nini&quot;, &quot;the app&quot;) is made by Gautam Singh Rathor, Delhi, India, trading as Garoono (&quot;Garoono&quot;, &quot;we&quot;). Nini is for parents and other adults. This page explains what the app collects, why, who gets it and how to delete it.
      </p>

      <h2 id="the-short-version">The short version</h2>

      <ul>
        <li>You do not need an account. The app uses a random anonymous ID.</li>
        <li>A photo leaves your phone only when you ask for an AI picture, and only after you say yes.</li>
        <li>Our server does not store your photos or the pictures made from them.</li>
        <li>Your baby&apos;s name, birthday, notes, first times, weight, height and pictures stay on your phone.</li>
        <li>There are no ads, and we never sell your data.</li>
      </ul>

      <h2 id="what-we-collect-and-why">What we collect and why</h2>

      <ul>
        <li><strong>Photos you choose.</strong> When you make an AI picture, the photo you picked is made smaller on your phone, which also removes its location data, and sent to our server. The server passes it to Google Gemini, which checks that the photo fits the backdrop and makes the picture. For a family picture this can be up to six photos and includes other people&apos;s faces.</li>
        <li><strong>Anonymous ID.</strong> Firebase Authentication gives the app a random ID, so your Snaps can be counted. It holds no name, email or phone number.</li>
        <li><strong>Usage counts.</strong> Under that ID our server keeps how many Snaps you used and how many pictures you tried on the last day you used it. We also keep a total of pictures made each day for all users together.</li>
        <li><strong>Purchases.</strong> Packs of Snaps are sold by Google Play or the App Store and managed with RevenueCat. We see which pack was bought, when, and your anonymous ID. We never see your card or bank details.</li>
        <li><strong>Device checks and settings.</strong> Firebase App Check confirms that a request comes from the real app on a real device. Firebase Remote Config sends the app its settings. Like any online service, our providers see technical data such as your IP address.</li>
        <li><strong>If you email us.</strong> We keep your message and email address to reply.</li>
      </ul>

      <h2 id="what-stays-on-your-phone">What stays on your phone</h2>

      <p>
        Your baby&apos;s name and birthday, notes, first times, weight, height, month cards and finished pictures are saved only on your phone. We cannot see them. Android may include the written memories in the backup of your own Google account if backups are turned on. If you save a picture to your gallery or share it, it goes where you send it.
      </p>

      <h2 id="photos-of-children">Photos of children</h2>

      <ul>
        <li><strong>Whose photos.</strong> Only send photos of your own child, or with the okay of the child&apos;s parent. For family pictures, only send photos of people who said yes.</li>
        <li><strong>What for.</strong> The photos are used only to make the picture you asked for. We do not identify anyone, build a face template or use the photos for ads.</li>
        <li><strong>Consent.</strong> The app asks before the first baby photo is sent, and asks separately before the first family photo. If you say no, nothing is sent.</li>
        <li><strong>How long.</strong> Our server holds a photo in memory while it works and does not write it to a database or file storage. Google handles it under its own terms for the Gemini API, and may keep it for a limited time to detect abuse.</li>
      </ul>

      <h2 id="who-else-is-involved">Who else is involved</h2>

      <ul>
        <li><strong>Google Gemini API.</strong> Checks your photos and makes the pictures. <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener noreferrer">ai.google.dev/gemini-api/terms</a></li>
        <li><strong>Google Firebase.</strong> Anonymous sign in, server, database, App Check and Remote Config. <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">firebase.google.com/support/privacy</a></li>
        <li><strong>RevenueCat.</strong> Purchase records. <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">www.revenuecat.com/privacy</a></li>
        <li><strong>Google Play and Apple App Store.</strong> Payments and app delivery.</li>
      </ul>

      <p>
        We may also share data if the law requires it or to protect the app from abuse.
      </p>

      <h2 id="where-it-is-processed">Where it is processed</h2>

      <p>
        Our server runs in Mumbai, India (Google Cloud). Google and RevenueCat may process data in the United States and other countries.
      </p>

      <h2 id="how-long-we-keep-data">How long we keep data</h2>

      <ul>
        <li><strong>Photos and pictures on our server.</strong> Not stored.</li>
        <li><strong>Usage counts and anonymous ID.</strong> Until you ask us to delete them.</li>
        <li><strong>Purchase records.</strong> As long as we need them to give you your Snaps and to meet tax and legal rules. Google and Apple keep their own records.</li>
        <li><strong>On your phone.</strong> Until you delete it in the app or remove the app.</li>
      </ul>

      <h2 id="your-choices-and-rights">Your choices and rights</h2>

      <ul>
        <li><strong>Delete what is on your phone.</strong> Open Settings in Nini and tap Delete my data. This removes your pictures, memories and your baby&apos;s name and birthday from the phone.</li>
        <li><strong>Delete what is on our server.</strong> Email <a href="mailto:garoono.digital@gmail.com">garoono.digital@gmail.com</a> and tell us roughly when you bought or used Snaps, or your Google Play order number, so we can find your anonymous ID. Snaps you have left are lost when it is deleted.</li>
        <li><strong>Legal rights.</strong> Under India&apos;s DPDP Act, the GDPR in the EU and UK and similar laws you can ask to see, correct or delete your data, take back your consent, and complain to your data protection authority. We reply within 30 days.</li>
      </ul>

      <h2 id="security">Security</h2>

      <p>
        Data travels over HTTPS. Our AI and payment keys stay on the server, never in the app. No system is perfectly safe, so we keep as little as we can.
      </p>

      <h2 id="children">Children</h2>

      <p>
        Nini is made for parents and other adults, not for children to use. The app shows and edits photos of babies, but it does not collect data directly from a child. If you think a child has used the app, email us and we will delete the data.
      </p>

      <h2 id="not-medical-advice">Not medical advice</h2>

      <p>
        The growth chart is a simple notebook. It does not judge your child&apos;s growth or give health advice. Ask a doctor about any concern.
      </p>

      <h2 id="changes">Changes</h2>

      <p>
        If this policy changes, the date at the top changes too.
      </p>

      <h2 id="contact">Contact</h2>

      <p>
        Gautam Singh Rathor (Garoono), Delhi, India. Email: <a href="mailto:garoono.digital@gmail.com">garoono.digital@gmail.com</a>
      </p>
    </LegalPage>
  );
}
