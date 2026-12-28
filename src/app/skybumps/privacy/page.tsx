import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "SkyBumps Privacy Policy · Garoono",
  description: "What the SkyBumps app collects, why, who gets it and how to delete it.",
  alternates: { canonical: "/skybumps/privacy/" },
};

export default function SkyBumpsPrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="28 Dec 2026">
      <p>
        SkyBumps (&quot;the app&quot;) is made by Gautam Singh Rathor, Delhi, India, trading as Garoono (&quot;Garoono&quot;, &quot;we&quot;). This page explains what the app collects, why, who gets it and how to delete it.
      </p>

      <h2 id="the-short-version">The short version</h2>

      <ul>
        <li>You do not need an account. The app uses a random anonymous ID.</li>
        <li>Your flights are saved on your phone. We do not keep a list of them.</li>
        <li>We never ask for your location.</li>
        <li>There are no ads, and we never sell your data.</li>
      </ul>

      <h2 id="what-we-collect-and-why">What we collect and why</h2>

      <ul>
        <li><strong>Your route and times.</strong> To make a forecast, the app sends the two airports and the departure and arrival times to our server. It does not send your name, airline or flight number. The server works out the forecast, answers, and does not save the flight.</li>
        <li><strong>Anonymous ID.</strong> Firebase Authentication gives the app a random ID, so purchases can be matched to you. It holds no name, email or phone number.</li>
        <li><strong>Purchases.</strong> Pro is sold by Google Play or the App Store and managed with RevenueCat. We see which plan was bought, when, and your anonymous ID. We never see your card or bank details.</li>
        <li><strong>App and device checks.</strong> Firebase App Check confirms that a request comes from the real app. Firebase Remote Config sends the app its settings.</li>
        <li><strong>Technical logs.</strong> Our server sees your IP address and uses it to stop abuse. Google Cloud keeps request logs with the time and IP address for about 30 days. The logs do not include your flight.</li>
        <li><strong>If you email us.</strong> We keep your message and email address to reply.</li>
      </ul>

      <h2 id="what-stays-on-your-phone">What stays on your phone</h2>

      <p>
        Your flights, saved forecasts, travel times, settings and your answers about how you feel about flying are saved only on your phone. We cannot see them. Your phone may include them in its own backup if backups are turned on.
      </p>

      <h2 id="who-else-is-involved">Who else is involved</h2>

      <ul>
        <li><strong>Google Firebase and Google Cloud.</strong> Anonymous ID, app checks, settings and our forecast server. <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">firebase.google.com/support/privacy</a></li>
        <li><strong>RevenueCat.</strong> Purchase records. <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">www.revenuecat.com/privacy</a></li>
        <li><strong>Google Play and Apple App Store.</strong> Payments and app delivery.</li>
        <li><strong>NOAA and the US National Weather Service.</strong> We get weather data from them. We do not send them anything about you.</li>
      </ul>

      <h2 id="where-it-is-processed">Where it is processed</h2>

      <p>
        Our server runs in the United States (Google Cloud). Google and RevenueCat may process data in other countries too.
      </p>

      <h2 id="how-long-we-keep-data">How long we keep data</h2>

      <ul>
        <li><strong>Flights.</strong> Not kept on our server.</li>
        <li><strong>Anonymous ID.</strong> Until you delete it in the app.</li>
        <li><strong>Technical logs.</strong> About 30 days.</li>
        <li><strong>Purchase records.</strong> As long as we need them to give you Pro and to meet tax and legal rules. Google and Apple keep their own records.</li>
      </ul>

      <h2 id="your-choices-and-rights">Your choices and rights</h2>

      <ul>
        <li><strong>Delete your data.</strong> Open Settings in SkyBumps and tap Delete my data. This removes your flights, answers and settings from the phone and deletes your anonymous ID.</li>
        <li><strong>Delete purchase records.</strong> Email <a href="mailto:garoono.digital@gmail.com">garoono.digital@gmail.com</a> with your order number, so we can find them. This does not cancel a subscription. Cancel it in Google Play or the App Store.</li>
        <li><strong>Legal rights.</strong> Under India&apos;s DPDP Act, the GDPR in the EU and UK and similar laws you can ask to see, correct or delete your data, and complain to your data protection authority. We reply within 30 days.</li>
      </ul>

      <h2 id="security">Security</h2>

      <p>
        Data travels over HTTPS. No system is perfectly safe, so we keep as little as we can.
      </p>

      <h2 id="children">Children</h2>

      <p>
        SkyBumps is not made for children under 13, and we do not knowingly collect data from them. If you think a child has used the app, email us.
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
