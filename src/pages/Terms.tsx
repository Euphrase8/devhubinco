import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Terms = () => {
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
              Terms of <span className="text-gradient-maroon">Service</span>
            </h1>
            <p className="text-muted-foreground mb-8">Last updated: January 2025</p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the services provided by DevHub Inc. ("Company", "we", "our", or "us"), 
                  you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, 
                  please do not use our services.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Description of Services</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  DevHub Inc. provides technology services including but not limited to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Mobile Application Development (React Native, iOS, Android)</li>
                  <li>Website Development (React, PHP, Laravel)</li>
                  <li>System Development (Enterprise solutions, Custom systems)</li>
                  <li>Hosting & Infrastructure (VPS, Server configuration)</li>
                  <li>Hardware Maintenance & Repair</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. User Accounts</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you create an account with us, you must provide accurate and complete information. 
                  You are responsible for:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                  <li>Ensuring your contact information is up to date</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Project Engagement</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  All project engagements are subject to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Written project proposals and scope agreements</li>
                  <li>Agreed-upon payment terms and milestones</li>
                  <li>Specified timelines and deliverables</li>
                  <li>Change request procedures for scope modifications</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Upon full payment, clients receive ownership of custom-developed code and assets 
                  as specified in project agreements. DevHub Inc. retains the right to use generic 
                  components, frameworks, and methodologies developed during projects. All pre-existing 
                  intellectual property remains the property of its original owner.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Payment Terms</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Payment terms are established in individual project agreements. Standard terms include:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Initial deposit required before project commencement</li>
                  <li>Milestone-based payments for larger projects</li>
                  <li>Final payment due upon project completion</li>
                  <li>Late payment fees may apply as specified in agreements</li>
                </ul>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Confidentiality</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Both parties agree to maintain the confidentiality of proprietary information 
                  shared during the course of projects. This includes but is not limited to business 
                  strategies, technical specifications, and customer data. Confidentiality obligations 
                  survive the termination of services.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  DevHub Inc. shall not be liable for any indirect, incidental, special, consequential, 
                  or punitive damages arising from the use of our services. Our total liability shall 
                  not exceed the amount paid for the specific service giving rise to the claim.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">9. Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Either party may terminate services with written notice as specified in project 
                  agreements. Upon termination, clients are responsible for payment of all completed 
                  work. DevHub Inc. will provide all completed deliverables and necessary handover 
                  documentation.
                </p>
              </section>

              <section className="card-glass rounded-2xl p-8 border border-border/50">
                <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p><strong className="text-foreground">DevHub Inc.</strong></p>
                  <p>Dar es Salaam, Tanzania</p>
                  <p>Email: legal@devhub.co.tz</p>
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

export default Terms;
