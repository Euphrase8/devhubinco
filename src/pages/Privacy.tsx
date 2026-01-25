import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Privacy <span className="text-gradient-maroon">Policy</span>
            </h1>
            <p className="text-muted-foreground mb-8">Last updated: January 2025</p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  DevHub Inc. ("we", "our", or "us") is committed to protecting your privacy. This Privacy 
                  Policy explains how we collect, use, disclose, and safeguard your information when you 
                  use our services, visit our website, or interact with us in any capacity.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may collect information about you in various ways:
                </p>
                <h3 className="text-lg font-medium text-foreground mt-4 mb-2">Personal Data</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Company name and business information</li>
                  <li>Account credentials</li>
                  <li>Payment information</li>
                  <li>Project-related communications</li>
                </ul>
                <h3 className="text-lg font-medium text-foreground mt-4 mb-2">Technical Data</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>IP address and browser type</li>
                  <li>Device information</li>
                  <li>Usage patterns and preferences</li>
                  <li>Cookies and tracking technologies</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Provide and maintain our services</li>
                  <li>Process and complete transactions</li>
                  <li>Communicate about projects and services</li>
                  <li>Send administrative information and updates</li>
                  <li>Respond to inquiries and offer support</li>
                  <li>Improve our services and user experience</li>
                  <li>Protect against fraudulent or illegal activity</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Information Sharing</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We do not sell your personal information. We may share your information in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li><strong className="text-foreground">Service Providers:</strong> With trusted third parties who assist in operations</li>
                  <li><strong className="text-foreground">Legal Requirements:</strong> When required by law or legal process</li>
                  <li><strong className="text-foreground">Business Transfers:</strong> In connection with mergers or acquisitions</li>
                  <li><strong className="text-foreground">Consent:</strong> With your explicit consent for specific purposes</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your 
                  personal information. This includes encryption, secure servers, and access controls. 
                  However, no method of transmission over the Internet is 100% secure, and we cannot 
                  guarantee absolute security.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes 
                  outlined in this Privacy Policy, unless a longer retention period is required by law. 
                  Project-related data may be retained for warranty and support purposes as specified 
                  in service agreements.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location, you may have the following rights:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">8. Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to track activity on our website and 
                  hold certain information. You can instruct your browser to refuse all cookies or to 
                  indicate when a cookie is being sent. However, some features of our service may not 
                  function properly without cookies.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">9. Third-Party Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our services may contain links to third-party websites or services. We are not 
                  responsible for the privacy practices of these third parties. We encourage you to 
                  read the privacy policies of any third-party services you access.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">10. Updates to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new Privacy Policy on this page and updating the "Last updated" date. 
                  Continued use of our services after changes constitutes acceptance of the revised policy.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">11. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p><strong className="text-foreground">DevHub Inc.</strong></p>
                  <p>Dar es Salaam, Tanzania</p>
                  <p>Email: privacy@devhub.co.tz</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
