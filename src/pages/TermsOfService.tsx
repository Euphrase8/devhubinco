import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-12">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-2 block">
                Legal
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-foreground">
                Terms of <span className="text-gradient-maroon">Service</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-1">
                Please read these terms of service carefully before using our services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Terms of Service Content */}
        <section className="py-8 pt-0">
          <div className="container-wide">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="prose prose-invert max-w-none"
              >
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">Agreement to Terms</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      These Terms constitute a legally binding agreement between you and DevHub Inc. 
                      ("we," "us," or "our"), governing your use of and access to our websites, 
                      products, services, and applications (collectively, the "Services"). By accessing 
                      or using our Services, you agree to be bound by these Terms.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Use License</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Subject to these Terms, DevHub Inc. grants you a limited, non-exclusive, 
                      non-transferable, revocable license to use our Services for your internal 
                      business purposes in accordance with the documentation provided with the Services.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      This license does not include any resale or commercial use of our Services or 
                      related documentation. You may not copy, modify, distribute, sell, or lease any 
                      part of our Services, nor may you reverse engineer or attempt to extract the 
                      source code of the software underlying the Services.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">User Responsibilities</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      You are responsible for:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2 space-y-1">
                      <li>Maintaining the confidentiality of your account credentials</li>
                      <li>All activities that occur under your account</li>
                      <li>Ensuring your use of the Services complies with applicable laws and regulations</li>
                      <li>Providing accurate and complete information when registering for an account</li>
                      <li>Accepting all risks associated with the use of our Services</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Prohibited Activities</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      You agree not to engage in any of the following activities:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2 space-y-1">
                      <li>Using the Services for any illegal purpose or in violation of applicable laws</li>
                      <li>Interfering with or disrupting the integrity or performance of the Services</li>
                      <li>Attempting to gain unauthorized access to the Services or related systems</li>
                      <li>Uploading or transmitting viruses, worms, or other malicious code</li>
                      <li>Reverse engineering, decompiling, or disassembling the Services</li>
                      <li>Using any robot, spider, scraper, or other automated means to access the Services</li>
                      <li>Collecting or storing personal data about other users without their consent</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Intellectual Property</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      All intellectual property rights in the Services are owned by DevHub Inc. or 
                      its licensors. The Services are protected by copyright, trademark, and other 
                      intellectual property laws. These Terms do not grant you any rights to use 
                      DevHub Inc.'s trademarks, service marks, or logos without our prior written consent.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      Any feedback, suggestions, or ideas you provide regarding the Services becomes 
                      the exclusive property of DevHub Inc. and may be used without restriction.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Limitation of Liability</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      In no event shall DevHub Inc., its officers, directors, employees, or agents be 
                      liable for any indirect, incidental, special, consequential, or punitive damages 
                      resulting from your use of the Services, including but not limited to loss of 
                      profits, data, or business opportunities.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      Our total liability to you for any claim arising from or related to these Terms 
                      or the Services shall not exceed the amount paid by you to use the Services in 
                      the twelve (12) months preceding the event giving rise to the claim.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Disclaimer of Warranties</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      The Services are provided "as is" and "as available" without warranties of any 
                      kind, either express or implied, including but not limited to implied warranties 
                      of merchantability, fitness for a particular purpose, or non-infringement.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      DevHub Inc. makes no representations or warranties regarding the accuracy, 
                      completeness, or reliability of any content, information, or services obtained 
                      through the Services.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Governing Law</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      These Terms shall be governed by and construed in accordance with the laws of 
                      Tanzania, without regard to conflict of law principles. Any disputes arising 
                      from these Terms or your use of the Services shall be subject to the exclusive 
                      jurisdiction of the courts located in Dar es Salaam, Tanzania.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Changes to Terms</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We reserve the right to modify these Terms at any time. We will notify you of 
                      significant changes by email or by posting a notice on our website. Your continued 
                      use of the Services after any changes constitutes acceptance of the modified Terms.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      We encourage you to review these Terms periodically to stay informed of updates.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Termination</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may terminate or suspend your access to the Services immediately, without prior 
                      notice or liability, for any reason whatsoever, including without limitation if 
                      you breach these Terms.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      Upon termination, your right to use the Services will cease immediately. If you 
                      wish to terminate your account, you may simply discontinue using the Services.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Contact Us</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions about these Terms of Service, please contact us:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2">
                      <li>By email: hello@devhubinc.com</li>
                      <li>By visiting this page on our website: https://www.devhubinc.com/contact</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border/30">
                  <p className="text-sm text-muted-foreground">
                    <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}