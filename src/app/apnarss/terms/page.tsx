import type { Metadata } from "next";
import LegalPage from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Apna RSS Terms of Use · Garoono",
  description: "The terms for using the Apna RSS app.",
  alternates: { canonical: "/apnarss/terms/" },
};

export default function ApnaRssTermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="23 Dec 2026">
      <p>
        These terms cover Apna RSS (&quot;Apna RSS&quot;, &quot;the app&quot;), made by Gautam Singh Rathor, Delhi, India, trading as Garoono (&quot;Garoono&quot;, &quot;we&quot;). By using the app you agree to them. If you do not agree, please do not use the app.
      </p>

      <h2 id="who-can-use-apna-rss">Who can use Apna RSS</h2>

      <p>
        You must be 13 or older. If you are under the age of adulthood where you live, use the app only with a parent or guardian&apos;s OK.
      </p>

      <h2 id="what-apna-rss-is">What Apna RSS is</h2>

      <ul>
        <li><strong>A free content app.</strong> Apna RSS brings together information, geet, prarthana and service work content about the Rashtriya Swayamsevak Sangh, written simply in Hindi for personal reading and learning.</li>
        <li><strong>It is independent.</strong> Apna RSS is made by Garoono. It is not an official app of the Rashtriya Swayamsevak Sangh and is not affiliated with, endorsed by or sponsored by that organisation or any of its bodies. The names are used only to describe what the content is about.</li>
        <li><strong>It is for information only.</strong> We try to keep the content accurate but cannot promise it is complete or free of mistakes.</li>
      </ul>

      <h2 id="using-the-content">Using the content</h2>

      <ul>
        <li>You may read, listen to and share the content for personal, non-commercial use.</li>
        <li>Please do not pass the content off as your own or as official material.</li>
        <li>Do not use the app to harass anyone, or for anything illegal.</li>
      </ul>

      <h2 id="songs-and-third-party-content">Songs, prayers and other content</h2>

      <p>
        Some geet, prayers and text come from traditional or third party sources and belong to their respective owners. We share them for learning. If you own the rights to something and want it removed, email us and we will take it down.
      </p>

      <h2 id="using-the-app-fairly">Using the app fairly</h2>

      <p>
        Please do not break, reverse engineer or copy the app, try to get around its limits or ads, or use bots and scripts against it. We may limit or block use that harms the app, other people or our costs.
      </p>

      <h2 id="free-use-and-ads">Free use and ads</h2>

      <p>
        The app is free to use. It may show ads through Google AdMob to help cover costs.
      </p>

      <h2 id="our-rights">Our rights</h2>

      <p>
        The app, its design, text and code belong to Garoono, except third party content that belongs to its owners. You may use the app for yourself for personal, non-commercial purposes. You may not copy or resell it.
      </p>

      <h2 id="availability-and-changes">Availability and changes</h2>

      <p>
        We run the app as a small team and may change, pause or stop features. We may update these terms. The date at the top changes when we do, and using the app after that means you accept the update.
      </p>

      <h2 id="liability">Liability</h2>

      <p>
        The app is provided as it is. To the extent the law allows, we are not responsible for decisions you make based on the app. Nothing here limits rights you have under the law that cannot be waived.
      </p>

      <h2 id="law">Law</h2>

      <p>
        These terms are governed by the laws of India, with the courts in Delhi having jurisdiction. If you are a consumer, you also keep the rights you have under the laws of the country where you live.
      </p>

      <h2 id="contact">Contact</h2>

      <p>
        Gautam Singh Rathor (Garoono), Delhi, India. Email: <a href="mailto:garoonotech@gmail.com">garoonotech@gmail.com</a>
      </p>
    </LegalPage>
  );
}
