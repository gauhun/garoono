import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Nini Terms of Use · Garoono",
  description: "The terms for using the Nini baby photo app.",
  alternates: { canonical: "/nini/terms/" },
};

export default function NiniTermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="28 Dec 2026">
      <p>
        These terms cover Baby Photoshoot at Home: Nini (&quot;Nini&quot;, &quot;the app&quot;), made by Gautam Singh Rathor, Delhi, India, trading as Garoono (&quot;Garoono&quot;, &quot;we&quot;). By using the app you agree to them. If you do not agree, please do not use the app.
      </p>

      <h2 id="who-can-use-nini">Who can use Nini</h2>

      <p>
        You must be an adult where you live. Nini is for parents, family and other adults, not for children to use.
      </p>

      <h2 id="your-photos">Your photos</h2>

      <ul>
        <li>Only use photos of your own child, or with the okay of the child&apos;s parent.</li>
        <li>For family pictures, only use photos of people who said yes.</li>
        <li>Everybody in a photo must be dressed. Never use Nini to make sexual, violent, hateful or misleading pictures, or pictures meant to hurt or trick someone.</li>
        <li>Your photos stay yours. You let us and our AI provider process them only to make the picture you asked for.</li>
      </ul>

      <h2 id="ai-pictures">AI pictures</h2>

      <p>
        Pictures are made with AI, so details can come out different from real life. Do not use them as proof of who someone is or of something that happened. You may keep, print and share your pictures for personal use.
      </p>

      <h2 id="snaps">Snaps</h2>

      <ul>
        <li>1 Snap makes 1 picture. Snaps are sold in packs, bought once. There is no subscription.</li>
        <li>If a picture cannot be made, the Snap is not used up.</li>
        <li>Snaps have no cash value and cannot be moved to another person.</li>
        <li>Nini has no account yet. If you remove the app, delete its data or change phones, unused Snaps may be lost. Email us with your order number and we will try to help.</li>
        <li>Payments and refunds are handled by Google Play or the App Store under their rules. Your legal rights are not affected.</li>
      </ul>

      <h2 id="memories-and-growth">Memories and growth</h2>

      <p>
        Notes and growth charts are kept on your phone, so keep your own copy of what matters to you. The growth chart is not medical advice.
      </p>

      <h2 id="using-the-app-fairly">Using the app fairly</h2>

      <p>
        Please do not break, copy or resell the app, try to get around its limits, or use bots against it. We may block use that harms the app, other people or our costs. We limit how many pictures can be made in a day.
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
