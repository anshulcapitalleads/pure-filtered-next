import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { Nav, Footer } from '@/components/Shell';

const TOC = [
  { id: 'intro',      h: 'Introduction' },
  { id: 'definitions', h: 'Interpretation and Definitions' },
  { id: 'collect',    h: 'Collecting and Using Your Personal Data' },
  { id: 'processing', h: 'Detailed Information on the Processing of Your Personal Data' },
  { id: 'gdpr',       h: 'GDPR Privacy' },
  { id: 'facebook',   h: 'Facebook Fan Page' },
  { id: 'children',   h: "Children's Privacy" },
  { id: 'links',      h: 'Links to Other Websites' },
  { id: 'changes',    h: 'Changes to this Privacy Policy' },
  { id: 'contact',    h: 'Contact Us' },
];

const p: CSSProperties = { fontSize: 16, lineHeight: 1.72, color: 'var(--fg-2)', margin: '0 0 14px' };
const h3: CSSProperties = { fontSize: 17, fontWeight: 700, color: 'var(--navy-800)', margin: '22px 0 10px', letterSpacing: '-0.01em' };

function Bullets({ items }: { items: string[] }) {
  return (
    <ul style={{ listStyle: 'none', margin: '0 0 16px', padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
      {items.map((item) => (
        <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ flexShrink: 0, width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', marginTop: 9, display: 'inline-block' }} />
          <span style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--fg-2)' }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function H2({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <h2 style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 'clamp(20px, 2.4vw, 26px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--navy-800)', margin: '0 0 16px' }}>
      <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--accent-soft-2)', fontFeatureSettings: '"tnum"', flexShrink: 0 }}>
        {String(num).padStart(2, '0')}
      </span>
      {children}
    </h2>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav solid />

      {/* ---- Header band ---- */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, var(--water-50) 0%, #ffffff 100%)' }}>
        <div className="pf-hero-field" aria-hidden="true">
          <div className="pf-blob" style={{ width: 420, height: 420, top: -150, right: -100, background: 'radial-gradient(circle, rgba(56,189,248,0.4), transparent 70%)' }} />
        </div>
        <div className="pf-container" style={{ position: 'relative', padding: 'clamp(48px, 7vw, 96px) 0' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none', marginBottom: 18 }}>
            <Icon name="arrow-left" size={16} /> Back to home
          </Link>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>Legal</div>
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(34px, 4.6vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--navy-800)', margin: '0 0 14px' }}>
            Privacy <span className="pf-em" style={{ color: 'var(--accent)' }}>Policy</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--fg-3)', margin: 0 }}>Last updated: July 3, 2025</p>
        </div>
      </section>

      {/* ---- Body ---- */}
      <section style={{ background: 'var(--bg-surface)', padding: 'clamp(56px, 8vw, 104px) 0' }}>
        <div className="pf-container">
          <div className="pf-privacy-layout" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'clamp(28px, 4vw, 56px)', alignItems: 'start' }}>

            {/* TOC */}
            <nav className="pf-privacy-toc" style={{ position: 'sticky', top: 96 }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--fg-3)', marginBottom: 14 }}>On this page</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {TOC.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} style={{ fontSize: 13.5, color: 'var(--fg-2)', textDecoration: 'none', fontWeight: 500, lineHeight: 1.4, display: 'block' }}>{s.h}</a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Content */}
            <div>

              {/* Notice banner */}
              <div style={{ padding: '18px 22px', borderRadius: 16, background: 'var(--accent-soft)', border: '1px solid var(--accent-soft-2)', display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 40 }}>
                <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}><Icon name="shield-check" size={20} /></span>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--fg-2)' }}>Your privacy matters to us. This page explains, in plain language, what we collect and how we use it.</p>
              </div>

              {/* 1 - Introduction */}
              <div id="intro" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={1}>Introduction</H2>
                <p style={p}>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
                <p style={p}>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
              </div>

              {/* 2 - Interpretation and Definitions */}
              <div id="definitions" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={2}>Interpretation and Definitions</H2>
                <h3 style={h3}>Interpretation</h3>
                <p style={p}>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
                <h3 style={h3}>Definitions</h3>
                <p style={{ ...p, marginBottom: 10 }}>For the purposes of this Privacy Policy:</p>
                <Bullets items={[
                  'Account means a unique account created for You to access our Service or parts of our Service.',
                  'Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to Pure Filtered, 68/72 York St, South Melbourne VIC 3205, Australia. For the purpose of the GDPR, the Company is the Data Controller.',
                  'Cookies are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.',
                  'Country refers to: Victoria, Australia.',
                  'Data Controller, for the purposes of the GDPR (General Data Protection Regulation), refers to the Company as the legal person which alone or jointly with others determines the purposes and means of the processing of Personal Data.',
                  'Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.',
                  'Facebook Fan Page is a public profile named Pure Filtered specifically created by the Company on the Facebook social network, accessible from https://www.facebook.com/purefiltered',
                  'Personal Data is any information that relates to an identified or identifiable individual. For the purposes of GDPR, Personal Data means any information relating to You such as a name, an identification number, location data, online identifier or to one or more factors specific to the physical, physiological, genetic, mental, economic, cultural or social identity.',
                  'Service refers to the Website.',
                  'Service Provider means any natural or legal person who processes the data on behalf of the Company.',
                  'Third-party Social Media Service refers to any website or any social network website through which a User can log in or create an account to use the Service.',
                  'Usage Data refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.',
                  'Website refers to Pure Filtered, accessible from www.get.purefiltered.com.au',
                  'You means the individual accessing or using the Service. Under GDPR, You can be referred to as the Data Subject or as the User.',
                ]} />
              </div>

              {/* 3 - Collecting and Using */}
              <div id="collect" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={3}>Collecting and Using Your Personal Data</H2>

                <h3 style={h3}>Types of Data Collected</h3>
                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 8 }}>Personal Data</p>
                <p style={p}>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You:</p>
                <Bullets items={[
                  'Email address',
                  'First name and last name',
                  'Phone number',
                  'Address, State, Province, ZIP/Postal code, City',
                  'Usage Data',
                ]} />

                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 8 }}>Usage Data</p>
                <p style={p}>Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device&apos;s Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
                <p style={p}>When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>

                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 8 }}>Tracking Technologies and Cookies</p>
                <p style={p}>We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. The technologies We use may include:</p>
                <Bullets items={[
                  'Necessary / Essential Cookies (Session) - These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features.',
                  'Cookies Policy / Notice Acceptance Cookies (Persistent) - These Cookies identify if users have accepted the use of cookies on the Website.',
                  'Functionality Cookies (Persistent) - These Cookies allow us to remember choices You make when You use the Website.',
                  'Tracking and Performance Cookies (Persistent - Third Parties) - These Cookies are used to track information about traffic to the Website and how users use the Website.',
                  'Targeting and Advertising Cookies (Persistent - Third Parties) - These Cookies track your browsing habits to enable Us to show advertising which is more likely to be of interest to You.',
                ]} />

                <h3 style={h3}>Use of Your Personal Data</h3>
                <p style={p}>The Company may use Personal Data for the following purposes:</p>
                <Bullets items={[
                  'To provide and maintain our Service, including to monitor the usage of our Service.',
                  'To manage Your Account: to manage Your registration as a user of the Service.',
                  'For the performance of a contract: the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased.',
                  'To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication regarding updates or informative communications related to the functionalities.',
                  'To provide You with news, special offers and general information about other goods, services and events which we offer.',
                  'To manage Your requests: To attend and manage Your requests to Us.',
                  'To deliver targeted advertising to You.',
                  'For business transfers: to evaluate or conduct a merger, divestiture, restructuring, reorganisation, dissolution, or other sale or transfer of some or all of Our assets.',
                  'For other purposes such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns.',
                ]} />

                <h3 style={h3}>Sharing Your Personal Data</h3>
                <p style={p}>We may share Your personal information in the following situations:</p>
                <Bullets items={[
                  'With Service Providers: We may share Your personal information with Service Providers to monitor and analyze the use of our Service, for payment processing, to contact You.',
                  'For business transfers: We may share or transfer Your personal information in connection with, or during negotiations of, any merger or sale of Company assets.',
                  'With Affiliates: We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy.',
                  'With business partners: We may share Your information with Our business partners to offer You certain products, services or promotions.',
                  'With other users: when You share personal information or otherwise interact in the public areas with other users.',
                  'With Your consent: We may disclose Your personal information for any other purpose with Your consent.',
                ]} />

                <h3 style={h3}>Retention of Your Personal Data</h3>
                <p style={p}>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.</p>

                <h3 style={h3}>Transfer of Your Personal Data</h3>
                <p style={p}>Your information, including Personal Data, is processed at the Company&apos;s operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to - and maintained on - computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.</p>

                <h3 style={h3}>Disclosure of Your Personal Data</h3>
                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 6 }}>Business Transactions</p>
                <p style={p}>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>
                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 6 }}>Law enforcement</p>
                <p style={p}>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>
                <p style={{ ...p, fontWeight: 600, color: 'var(--navy-800)', marginBottom: 8 }}>Other legal requirements</p>
                <p style={p}>The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
                <Bullets items={[
                  'Comply with a legal obligation',
                  'Protect and defend the rights or property of the Company',
                  'Prevent or investigate possible wrongdoing in connection with the Service',
                  'Protect the personal safety of Users of the Service or the public',
                  'Protect against legal liability',
                ]} />

                <h3 style={h3}>Security of Your Personal Data</h3>
                <p style={p}>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>
              </div>

              {/* 4 - Detailed Processing */}
              <div id="processing" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={4}>Detailed Information on the Processing of Your Personal Data</H2>

                <h3 style={h3}>Analytics</h3>
                <p style={p}>We may use third-party Service Providers to monitor and analyze the use of our Service, including Google Analytics and Facebook.</p>

                <h3 style={h3}>Advertising</h3>
                <p style={p}>We may use third-party Service Providers to show advertisements to You, including Google AdSense &amp; DoubleClick Cookie and Facebook advertising products.</p>

                <h3 style={h3}>Behavioral Remarketing</h3>
                <p style={p}>The Company uses remarketing services to advertise to You after You accessed or visited our Service. We and Our third-party vendors use cookies and non-cookie technologies to help Us recognize Your Device and understand how You use our Service so that We can improve our Service to reflect Your interests.</p>
                <p style={p}>These third-party vendors collect, store, use, process and transfer information about Your activity on Our Service in accordance with their Privacy Policies and to enable Us to:</p>
                <Bullets items={[
                  'Measure and analyze traffic and browsing activity on Our Service',
                  'Show advertisements for our products and/or services to You on third-party websites or apps',
                  'Measure and analyze the performance of Our advertising campaigns',
                ]} />
                <p style={p}>You can opt-out of interest-based advertising through the NAI (networkadvertising.org), EDAA (youronlinechoices.eu), or DAA (optout.aboutads.info) opt-out programs.</p>

                <h3 style={h3}>Advertising Vendors</h3>
                <Bullets items={[
                  'Google Ads (AdWords) - opt-out: https://www.google.com/settings/ads/anonymous',
                  'AdRoll - opt-out: https://www.adroll.com/about/privacy',
                  'Facebook - opt-out: https://www.facebook.com/settings/?tab=ads',
                ]} />

                <h3 style={h3}>Usage, Performance and Miscellaneous</h3>
                <p style={p}>We may use third-party Service Providers to provide better improvement of our Service, including Google Places to provide geographic-based features. Google Places collects information from Your Device which can be identified by Google to improve its services.</p>
              </div>

              {/* 5 - GDPR */}
              <div id="gdpr" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={5}>GDPR Privacy</H2>
                <h3 style={h3}>Legal Basis for Processing Personal Data under GDPR</h3>
                <p style={p}>We may process Personal Data under the following conditions: Consent, Performance of a contract, Legal obligations, Vital interests, Public interests, and Legitimate interests.</p>

                <h3 style={h3}>Your Rights under the GDPR</h3>
                <p style={p}>The Company undertakes to respect the confidentiality of Your Personal Data and to guarantee You can exercise Your rights. You have the right under this Privacy Policy to:</p>
                <Bullets items={[
                  'Request access to Your Personal Data - the right to access, update or delete the information We have on You.',
                  'Request correction of the Personal Data that We hold about You.',
                  'Object to processing of Your Personal Data - this right exists where We are relying on a legitimate interest as the legal basis for Our processing.',
                  'Request erasure of Your Personal Data - You have the right to ask Us to delete or remove Personal Data when there is no good reason for Us to continue processing it.',
                  'Request the transfer of Your Personal Data - We will provide to You, or to a third-party You have chosen, Your Personal Data in a structured, commonly used, machine-readable format.',
                  'Withdraw Your consent - You have the right to withdraw Your consent on using your Personal Data.',
                ]} />

                <h3 style={h3}>Exercising of Your GDPR Data Protection Rights</h3>
                <p style={p}>You may exercise Your rights of access, rectification, cancellation and opposition by contacting Us. Please note that We may ask You to verify Your identity before responding to such requests. If You make a request, We will try our best to respond to You as soon as possible.</p>
                <p style={p}>You have the right to complain to a Data Protection Authority about Our collection and use of Your Personal Data. For more information, if You are in the European Economic Area (EEA), please contact Your local data protection authority in the EEA.</p>
              </div>

              {/* 6 - Facebook Fan Page */}
              <div id="facebook" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={6}>Facebook Fan Page</H2>
                <h3 style={h3}>Data Controller for the Facebook Fan Page</h3>
                <p style={p}>The Company is the Data Controller of Your Personal Data collected while using the Service. As operator of the Facebook Fan Page https://www.facebook.com/purefiltered, the Company and the operator of the social network Facebook are Joint Controllers.</p>
                <p style={p}>The Company has entered into agreements with Facebook that define the terms for use of the Facebook Fan Page, among other things. These terms are based mostly on the Facebook Terms of Service: https://www.facebook.com/terms.php</p>
                <h3 style={h3}>Facebook Insights</h3>
                <p style={p}>We use the Facebook Insights function in connection with the operation of the Facebook Fan Page and on the basis of the GDPR, in order to obtain anonymized statistical data about Our users. For this purpose, Facebook places a Cookie on the device of the user visiting Our Facebook Fan Page. Each Cookie contains a unique identifier code and remains active for a period of two years, except when it is deleted before the end of this period.</p>
                <p style={p}>Facebook receives, records and processes the information stored in the Cookie, especially when the user visits the Facebook services, services that are provided by other members of the Facebook Fan Page and services by other companies that use Facebook services.</p>
              </div>

              {/* 7 - Children's Privacy */}
              <div id="children" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={7}>{"Children's Privacy"}</H2>
                <p style={p}>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us.</p>
                <p style={p}>If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers. If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent&apos;s consent before We collect and use that information.</p>
              </div>

              {/* 8 - Links */}
              <div id="links" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={8}>Links to Other Websites</H2>
                <p style={p}>Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party&apos;s site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
                <p style={p}>We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</p>
              </div>

              {/* 9 - Changes */}
              <div id="changes" style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                <H2 num={9}>Changes to this Privacy Policy</H2>
                <p style={p}>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
                <p style={p}>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the &quot;Last updated&quot; date at the top of this Privacy Policy.</p>
                <p style={p}>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
              </div>

              {/* 10 - Contact */}
              <div id="contact" style={{ marginBottom: 8, scrollMarginTop: 96 }}>
                <H2 num={10}>Contact Us</H2>
                <p style={p}>If you have any questions about this Privacy Policy, You can contact us:</p>

                <div style={{ marginTop: 8, padding: 24, borderRadius: 'var(--card-radius)', background: 'var(--bg-page)', border: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 46, height: 46, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      <Icon name="phone" size={22} />
                    </span>
                    <div>
                      <div style={{ fontSize: 14, color: 'var(--fg-3)' }}>Questions about your privacy?</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)' }}>1300 946 039</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 12.5, color: 'var(--fg-3)', fontStyle: 'italic', maxWidth: 320 }}>This policy is a design draft and should be reviewed by a qualified legal professional before publication.</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
