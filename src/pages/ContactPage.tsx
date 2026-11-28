import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { Breadcrumb } from '../components/Breadcrumb';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const { language, t, addToast } = useApp();
  useSeoMeta(t.contact.title, t.contact.subtitle);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = language === 'id' ? 'Nama minimal 2 karakter.' : 'Please enter at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = language === 'id' ? 'Masukkan alamat email yang valid.' : 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = language === 'id' ? 'Subjek minimal 3 karakter.' : 'Subject must be at least 3 characters.';
    }
    if (message.trim().length < 10) {
      next.message =
        language === 'id' ? 'Pesan minimal 10 karakter agar kami memahami kebutuhan Anda.' : 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    addToast(t.contact.successTitle, 'success');
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.contact }]} />

      <header className="mt-6 mb-12 max-w-3xl space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.contact.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6] leading-relaxed">
          {t.contact.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52]">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#0F766E] dark:text-[#14B8A6]" />
              <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
                {t.contact.successTitle}
              </h2>
              <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] max-w-md mx-auto leading-relaxed">
                {t.contact.successDesc}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-sm font-semibold"
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0D2235] dark:text-white mb-2">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Contoh: Ardiansyah Pratama"
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF7] dark:bg-[#07131D] border text-sm text-[#0D2235] dark:text-white focus:outline-none ${
                      errors.name ? 'border-red-500' : 'border-[#E5E0D5] dark:border-[#1E3A52] focus:border-[#EA580C]'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0D2235] dark:text-white mb-2">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="nama@email.com"
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF7] dark:bg-[#07131D] border text-sm text-[#0D2235] dark:text-white focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-[#E5E0D5] dark:border-[#1E3A52] focus:border-[#EA580C]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0D2235] dark:text-white mb-2">
                  {t.contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder={language === 'id' ? 'Rekomendasi Rute Lombok 4 Hari' : '4-Day Lombok Route Inquiry'}
                  className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF7] dark:bg-[#07131D] border text-sm text-[#0D2235] dark:text-white focus:outline-none ${
                    errors.subject ? 'border-red-500' : 'border-[#E5E0D5] dark:border-[#1E3A52] focus:border-[#EA580C]'
                  }`}
                />
                {errors.subject && <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0D2235] dark:text-white mb-2">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder={
                    language === 'id'
                      ? 'Tuliskan rencana perjalanan atau pertanyaan Anda...'
                      : 'Share your travel dates, interests, or questions...'
                  }
                  className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF7] dark:bg-[#07131D] border text-sm text-[#0D2235] dark:text-white focus:outline-none resize-y ${
                    errors.message ? 'border-red-500' : 'border-[#E5E0D5] dark:border-[#1E3A52] focus:border-[#EA580C]'
                  }`}
                />
                {errors.message && <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{t.actions.sendMessage}</span>
              </button>
            </form>
          )}
        </div>

        {/* Direct Admin & Social Details */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F2EFE9]/80 dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white">
              {language === 'id' ? 'Kontak Langsung & Admin' : 'Direct Contact & Editorial Desk'}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0D2235] dark:text-white">Studio ARDX LOMBOK KEREN</p>
                  <p className="text-[#4B6073] dark:text-[#9CB3C6]">
                    Jl. Pariwisata Mandalika No. 18, Mataram & Kuta, Nusa Tenggara Barat 83573
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0D2235] dark:text-white">Email Redaksi</p>
                  <a href="mailto:hello@ardxlombokkeren.id" className="text-[#0B3954] dark:text-[#38BDF8] hover:underline">
                    hello@ardxlombokkeren.id
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0D2235] dark:text-white">WhatsApp Travel Concierge</p>
                  <a
                    href="https://wa.me/6281907001234"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0F766E] dark:text-[#14B8A6] font-semibold hover:underline mt-0.5"
                  >
                    +62 819-0700-1234
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5E0D5] dark:border-[#1E3A52]">
              <p className="text-xs font-semibold text-[#4B6073] dark:text-[#9CB3C6] mb-3">
                {language === 'id' ? 'Kanal Media Sosial' : 'Official Social Channels'}
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-medium">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] hover:border-[#EA580C] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] hover:border-[#EA580C] transition-colors"
                >
                  YouTube
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] hover:border-[#EA580C] transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
