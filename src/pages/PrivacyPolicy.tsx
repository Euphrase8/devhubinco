import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicy() {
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
                Privacy <span className="text-gradient-maroon">Policy</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-1">
                Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-8 pt-0">
          <div className="container-wide">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="prose prose-invert max-w-none"
              >
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">Introduction</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      DevHub Inc. ("we," "us," or "our") operates the DevHub Inc. website and related services 
                      (the "Service"). This page informs you of our policies regarding the collection, use, and 
                      disclosure of personal data when you use our Service and the choices you have associated 
                      with that data.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Information Collection and Use</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We collect several different types of information for various purposes to provide and 
                      improve our Service to you. Personal data may include but is not limited to your email 
                      address, first name, last name, phone number, and usage data.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      Usage Data is collected automatically when using the Service. This may include information 
                      such as your computer's Internet Protocol address (e.g., IP address), browser type, browser 
                      version, the pages of our Service that you visit, the time and date of your visit, the time 
                      spent on those pages, unique device identifiers, and other diagnostic data.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Types of Data Collected</h2>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Personal Data</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          While using our Service, we may ask you to provide us with certain personally 
                          identifiable information that can be used to contact or identify you ("Personal Data"). 
                          Personally identifiable information may include, but is not limited to:
                        </p>
                        <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2 space-y-1">
                          <li>Email address</li>
                          <li>First name and last name</li>
                          <li>Phone number</li>
                          <li>Address, State, Province, ZIP/Postal code</li>
                          <li>Usage Data</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Usage Data</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          We may also collect information about how the Service is accessed and used 
                          ("Usage Data"). This Usage Data may include information such as your computer's 
                          Internet Protocol address (e.g., IP address), browser type, browser version, 
                          the pages of our Service that you visit, the time and date of your visit, 
                          the time spent on those pages, unique device identifiers, and other diagnostic data.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Use of Data</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      DevHub Inc. uses the collected data for various purposes:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2 space-y-1">
                      <li>To provide and maintain our Service</li>
                      <li>To notify you about changes to our Service</li>
                      <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
                      <li>To provide customer support</li>
                      <li>To gather analysis or valuable information so that we can improve our Service</li>
                      <li>To monitor the usage of our Service</li>
                      <li>To detect, prevent, and address technical issues</li>
                      <li>To provide customer care and support</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Security of Data</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      The security of your data is important to us but remember that no method of transmission 
                      over the Internet or method of electronic storage is 100% secure. While we strive to use 
                      commercially acceptable means to protect your Personal Data, we cannot guarantee its 
                      absolute security.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Service Providers</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may employ third-party companies and individuals due to the following reasons:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 mt-2 space-y-1">
                      <li>To facilitate our Service</li>
                      <li>To provide the Service on our behalf</li>
                      <li>To perform Service-related services</li>
                      <li>To assist us in analyzing how our Service is used</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      These third parties have access to your Personal Data only to perform these tasks on our 
                      behalf and are obligated not to disclose or use it for any other purpose.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Children's Privacy</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly 
                      collect personally identifiable information from anyone under the age of 18. If you are 
                      a parent or guardian and you are aware that your Children has provided us with Personal 
                      Data, please contact us. If we become aware that we have collected Personal Data from 
                      children without verification of parental consent, we take steps to remove that information 
                      from our servers.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Changes to This Privacy Policy</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may update our Privacy Policy from time to time. We will notify you of any changes by 
                      posting the new Privacy Policy on this page. We will let you know via email and/or a 
                      prominent notice on our Service, prior to the change becoming effective and update the 
                      "effective date" at the top of this Privacy Policy. You are advised to review this Privacy 
                      Policy periodically for any changes. Changes to this Privacy Policy are effective when 
                      they are posted on this page.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Contact Us</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions about this Privacy Policy, please contact us:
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