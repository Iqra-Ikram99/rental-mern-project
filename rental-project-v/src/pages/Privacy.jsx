import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Eye, Database, Clock, Users, Mail, Lock, FileText } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-brand-light/30 dark:from-primary dark:to-primary-light py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-brand-primary text-sm font-semibold uppercase tracking-wider bg-brand-primary/10 px-4 py-2 rounded-full">
            Your Privacy Matters
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mt-6 mb-4">
            Privacy <span className="text-brand-primary">Policy</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-primary to-brand-primary-light rounded-full mx-auto mb-6"></div>
          <p className="text-text-secondary dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Last updated: January 2025
          </p>
        </div>

        <div className="bg-white dark:bg-primary-light rounded-2xl shadow-xl overflow-hidden">
          {/* Summary Card */}
          <div className="bg-gradient-to-r from-brand-primary/10 to-brand-primary/5 p-6 border-b border-brand-primary/20">
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-brand-primary flex-shrink-0" />
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-white mb-2">
                  Our Commitment to Your Privacy
                </h2>
                <p className="text-text-secondary dark:text-slate-300">
                  At Grab&Go, we take your privacy seriously. This policy explains how we collect, use, 
                  and protect your information when you use our rental marketplace platform.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Information We Collect</h2>
            </div>
            <div className="space-y-3 text-text-secondary dark:text-slate-300">
              <p>We collect information you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-text-primary dark:text-white">Account Information:</strong> Name, email address, phone number, and location</li>
                <li><strong className="text-text-primary dark:text-white">Profile Information:</strong> Profile photo, bio, and verification documents</li>
                <li><strong className="text-text-primary dark:text-white">Transaction Information:</strong> Items listed, rented, payment details, and transaction history</li>
                <li><strong className="text-text-primary dark:text-white">Communication Data:</strong> Messages sent through our platform</li>
                <li><strong className="text-text-primary dark:text-white">Usage Data:</strong> How you interact with our website and services</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">How We Use Your Information</h2>
            </div>
            <div className="space-y-3 text-text-secondary dark:text-slate-300">
              <p>We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Create and manage your account</li>
                <li>Facilitate rental transactions between users</li>
                <li>Verify user identities and prevent fraud</li>
                <li>Process payments securely</li>
                <li>Communicate with you about rentals, updates, and promotions</li>
                <li>Improve our platform and user experience</li>
                <li>Provide customer support</li>
                <li>Ensure safety and security of our community</li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Information Sharing</h2>
            </div>
            <div className="space-y-3 text-text-secondary dark:text-slate-300">
              <p>We share your information only in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-text-primary dark:text-white">Between Renters and Owners:</strong> When you rent or list an item, relevant contact information is shared to facilitate the transaction</li>
                <li><strong className="text-text-primary dark:text-white">Service Providers:</strong> We work with trusted partners who help us process payments, verify identities, and provide customer support</li>
                <li><strong className="text-text-primary dark:text-white">Legal Compliance:</strong> When required by law or to protect our rights and safety of our users</li>
                <li><strong className="text-text-primary dark:text-white">Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
              </ul>
              <p className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <strong className="text-amber-800 dark:text-amber-300">Note:</strong> We never sell your personal information to third parties for marketing purposes.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Data Security</h2>
            </div>
            <div className="space-y-3 text-text-secondary dark:text-slate-300">
              <p>We implement comprehensive security measures to protect your information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Encryption of sensitive data during transmission (SSL/TLS)</li>
                <li>Secure storage of passwords using industry-standard hashing</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication requirements</li>
                <li>Monitoring for suspicious activities</li>
              </ul>
              <p className="mt-3">While we take every precaution, no method of transmission over the Internet is 100% secure. We encourage you to use strong passwords and enable two-factor authentication when available.</p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Your Rights & Choices</h2>
            </div>
            <div className="space-y-3 text-text-secondary dark:text-slate-300">
              <p>You have the following rights regarding your information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-text-primary dark:text-white">Access:</strong> Request a copy of your personal data</li>
                <li><strong className="text-text-primary dark:text-white">Correction:</strong> Update or correct inaccurate information</li>
                <li><strong className="text-text-primary dark:text-white">Deletion:</strong> Request deletion of your account and data</li>
                <li><strong className="text-text-primary dark:text-white">Opt-out:</strong> Unsubscribe from marketing communications</li>
                <li><strong className="text-text-primary dark:text-white">Data Portability:</strong> Receive your data in a structured format</li>
              </ul>
              <p className="mt-3">To exercise these rights, please contact us at <a href="mailto:privacy@grabandgo.pk" className="text-brand-primary hover:underline">privacy@grabandgo.pk</a></p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Updates to This Policy</h2>
            </div>
            <p className="text-text-secondary dark:text-slate-300">
              We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. 
              We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. 
              We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-6 h-6 text-brand-primary" />
              <h2 className="text-xl font-semibold text-text-primary dark:text-white">Contact Us</h2>
            </div>
            <div className="space-y-2 text-text-secondary dark:text-slate-300">
              <p>If you have questions, concerns, or requests regarding this privacy policy:</p>
              <p className="mt-2">
                📧 Email: <a href="mailto:privacy@grabandgo.pk" className="text-brand-primary hover:underline">privacy@grabandgo.pk</a><br />
                📞 Phone: <a href="tel:+923001234567" className="text-brand-primary hover:underline">+92 300 1234567</a><br />
                📍 Address: Lahore, Pakistan
              </p>
            </div>
          </section>

          {/* Data Retention Section */}
          <div className="bg-slate-50 dark:bg-primary rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-text-primary dark:text-white mb-2">Data Retention Period</h3>
            <p className="text-sm text-text-secondary dark:text-slate-400">
              We retain your account information for as long as your account is active. If you close your account, 
              we will delete your personal information within 30 days, except where we need to retain it for legal, 
              regulatory, or legitimate business purposes (such as fraud prevention).
            </p>
          </div>

          {/* Children's Privacy Note */}
          <div className="bg-slate-50 dark:bg-primary rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-text-primary dark:text-white mb-2">Children's Privacy</h3>
            <p className="text-sm text-text-secondary dark:text-slate-400">
              Our services are not directed to individuals under 18. We do not knowingly collect personal information from minors. 
              If you believe a minor has provided us with personal information, please contact us immediately.
            </p>
          </div>

          {/* Acceptance Section */}
          <div className="text-center pt-4">
            <p className="text-text-secondary dark:text-slate-400 text-sm">
              By using Grab&Go, you acknowledge that you have read and understood this Privacy Policy.
            </p>
            <Link 
              to="/" 
              className="inline-block mt-4 text-brand-primary hover:underline font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Privacy;