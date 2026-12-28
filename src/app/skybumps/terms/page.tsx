import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "SkyBumps Terms of Use · Garoono",
  description: "The terms for using the SkyBumps turbulence forecast app.",
  alternates: { canonical: "/skybumps/terms/" },
};

export default function SkyBumpsTermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="28 Dec 2026">
      <p>
        These terms cover SkyBumps (&quot;the app&quot;), made by Gautam Singh Rathor, Delhi, India, trading as Garoono (&quot;Garoono&quot;, &quot;we&quot;). By using the app you agree to them. If you do not agree, please do not use the app.
      </p>

      <h2 id="for-information-only">For information only</h2>

      <p>
        SkyBumps is not for flight planning, and pilots must not use it to make decisions. On board, always follow the crew. Keep your seat belt on when you are seated, even when the forecast looks smooth.
      </p>

      <h2 id="forecasts-can-be-wrong">Forecasts can be wrong</h2>

      <p>
        Forecasts come from weather data and our own calculation. The plane may take another route or height, and the weather may change. A flight that looks smooth can be bumpy, and the other way round. Travel day times are a guide too, so check your airline&apos;s times.
      </p>

      <h2 id="not-medical-advice">Not medical advice</h2>

      <p>
        The breathing guide and the short answers are there to help you feel calmer. They are not a treatment for anxiety or any other condition. Ask a doctor about any concern.
      </p>

      <h2 id="pro">Pro</h2>

      <ul>
        <li><strong>Weekly and monthly.</strong> These renew by themselves until you cancel. Cancel at least 24 hours before the next payment in your Google Play or App Store account. Removing the app does not cancel them.</li>
        <li><strong>Free trial.</strong> If a trial is offered, the app shows its length and the date of the first payment. Cancel before that date and you pay nothing.</li>
        <li><strong>Lifetime.</strong> You pay once. It covers the Pro features in the app today and normal improvements to them, for as long as we run the app. New features that cost us money each time they are used may be sold separately. If you already have a subscription, cancel it yourself, because the store does not do it for you.</li>
        <li><strong>Payments and refunds.</strong> Google Play and the App Store handle them under their rules. Your legal rights are not affected.</li>
      </ul>

      <h2 id="using-the-app-fairly">Using the app fairly</h2>

      <p>
        Please do not break, copy or resell the app or its forecasts, try to get around its limits, or use bots against it. We may block use that harms the app, other people or our costs.
      </p>

      <h2 id="weather-data">Weather data</h2>

      <p>
        Weather data comes from NOAA and the US National Weather Service. They do not endorse SkyBumps, and our forecast is not an official one.
      </p>

      <h2 id="availability-and-changes">Availability and changes</h2>

      <p>
        We are a small team and may change, pause or stop features. We may update these terms. The date at the top changes when we do.
      </p>

      <h2 id="liability">Liability</h2>

      <p>
        The app is provided as it is. As far as the law allows, we are not responsible for losses from using it. Nothing here limits rights that the law does not let you give up.
      </p>

      <h2 id="law">Law</h2>

      <p>
        These terms follow the laws of India, with the courts in Delhi. If you are a consumer, you also keep the rights you have where you live.
      </p>

      <h2 id="contact">Contact</h2>

      <p>
        Gautam Singh Rathor (Garoono), Delhi, India. Email: <a href="mailto:garoono.digital@gmail.com">garoono.digital@gmail.com</a>
      </p>
    </LegalPage>
  );
}
