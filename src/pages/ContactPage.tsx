import { useRef, useState } from 'react';
import { Check, Copy, Instagram, Paperclip, Send, X } from 'lucide-react';
import type { Language } from '../content/homepageContent';
import type { SitePagesCopy } from '../content/sitePagesContent';

interface ContactPageProps {
  copy: SitePagesCopy;
  lang: Language;
  onBackHome: () => void;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function ContactPage({ copy, lang }: ContactPageProps) {
  const isRtl = lang === 'ar';
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedDm, setCopiedDm] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const appendFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    const nextList = Array.from(incoming);
    const oversized = nextList.some((file) => file.size > MAX_FILE_BYTES);
    const accepted = nextList.filter((file) => file.size <= MAX_FILE_BYTES);

    if (oversized) {
      setErrorMsg(copy.contact.form.errorFileTooLarge);
    } else {
      setErrorMsg(null);
    }

    if (accepted.length === 0) return;

    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const uniqueNew = accepted.filter(
        (f) => !existingNames.has(`${f.name}-${f.size}`),
      );
      return [...prev, ...uniqueNew];
    });
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMsg(copy.contact.form.errorRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(copy.contact.form.errorEmail);
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setSubject('');
    setMessage('');
    setFiles([]);
    setErrorMsg(null);
    setSubmitted(false);
  };

  const handleCopyDm = async () => {
    try {
      await navigator.clipboard.writeText(copy.contact.instagram.dmTemplate);
      setCopiedDm(true);
      window.setTimeout(() => setCopiedDm(false), 2500);
    } catch {
      setCopiedDm(true);
      window.setTimeout(() => setCopiedDm(false), 2500);
    }
  };

  return (
    <div className="font-editorial-intro min-h-screen bg-[#F1F1EE] pb-24 pt-10 text-[#1C1C1B] sm:pt-12">
      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 md:px-12">
        {/* Quiet Editorial Top Header */}
        <div className="mb-10 max-w-2xl space-y-3 border-b border-[#1C1C1B]/10 pb-8">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.06em] text-[#454542]">
            <span aria-hidden="true" className="inline-block leading-none rtl:-scale-x-100">
              ↳
            </span>
            <span>{copy.contact.kicker}</span>
          </div>

          <h1
            className={`font-normal text-[#1D1D1B] [text-wrap:balance] ${
              isRtl
                ? 'text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.35]'
                : 'text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.18] tracking-[-0.025em]'
            }`}
          >
            {copy.contact.headline}
          </h1>

          <p className="text-[14.5px] leading-relaxed text-[#666661] sm:text-[15px]">
            {copy.contact.lead}
          </p>
        </div>

        {/* Calm Two-Column Studio Desk */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Form Surface */}
          <div className="rounded-[16px] border border-[#1C1C1B]/10 bg-[#F7F7F4] p-6 sm:p-9 lg:col-span-7">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#1C1C1B]/15 bg-[#EAEAE5] text-[#1C1C1B]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>

                <h2 className="text-2xl font-normal tracking-tight text-[#1C1C1B]">
                  {copy.contact.form.successTitle}
                </h2>

                <p className="text-[15px] leading-relaxed text-[#595954]">
                  {copy.contact.form.successBody}
                </p>

                <p className="rounded-[10px] border border-[#1C1C1B]/10 bg-[#F1F1EE] p-4 text-xs leading-relaxed text-[#595954]">
                  {copy.contact.form.deliveryPendingNote}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#666661]">
                  <span>{email}</span>
                  <span aria-hidden="true">·</span>
                  <span>{subject}</span>
                  {files.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{files.length}</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#1C1C1B] px-6 py-2.5 text-sm font-medium text-[#F1F1EE] hover:bg-[#333330] transition-colors cursor-pointer"
                >
                  {copy.contact.form.resetBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-[10px] border border-[#9E3B33]/30 bg-[#9E3B33]/8 px-4 py-3 text-sm text-[#7E2B24]"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-[#1C1C1B]"
                  >
                    {copy.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.contact.form.emailPlaceholder}
                    className="w-full rounded-[10px] border border-[#1C1C1B]/12 bg-[#F1F1EE] px-4 py-3 text-sm text-[#1C1C1B] placeholder:text-[#666661]/65 focus:border-[#1C1C1B] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-medium text-[#1C1C1B]"
                  >
                    {copy.contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={copy.contact.form.subjectPlaceholder}
                    className="w-full rounded-[10px] border border-[#1C1C1B]/12 bg-[#F1F1EE] px-4 py-3 text-sm text-[#1C1C1B] placeholder:text-[#666661]/65 focus:border-[#1C1C1B] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#1C1C1B]"
                  >
                    {copy.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.contact.form.messagePlaceholder}
                    className="w-full resize-y rounded-[10px] border border-[#1C1C1B]/12 bg-[#F1F1EE] px-4 py-3.5 text-sm text-[#1C1C1B] placeholder:text-[#666661]/65 focus:border-[#1C1C1B] focus:outline-none"
                  />
                </div>

                {/* Quiet File Attachment Dropzone */}
                <div className="space-y-2.5">
                  <span className="block text-[13px] font-medium text-[#1C1C1B]">
                    {copy.contact.form.filesLabel}
                  </span>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={(e) => {
                      appendFiles(e.target.files);
                      e.target.value = '';
                    }}
                    className="sr-only"
                    aria-label={copy.contact.form.filesLabel}
                  />

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      appendFiles(e.dataTransfer.files);
                    }}
                    className={`flex flex-col items-start justify-between gap-4 rounded-[12px] border border-dashed p-4 transition-colors sm:flex-row sm:items-center ${
                      isDragging
                        ? 'border-[#1C1C1B] bg-[#EAEAE5]'
                        : 'border-[#1C1C1B]/20 bg-[#F1F1EE]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#1C1C1B]/12 bg-[#F7F7F4] text-[#1C1C1B]">
                        <Paperclip className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="space-y-0.5">
                        <span className="block text-xs font-medium text-[#1C1C1B] sm:text-sm">
                          {copy.contact.form.filesHint}
                        </span>
                        <span className="block text-[11px] text-[#666661]">
                          {copy.contact.form.filesLimits}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[38px] rounded-[8px] border border-[#1C1C1B]/15 bg-[#F7F7F4] px-4 py-1.5 text-xs font-medium text-[#1C1C1B] hover:bg-[#EAEAE5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copy.contact.form.filesButton}
                    </button>
                  </div>

                  {files.length > 0 && (
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${file.size}`}
                          className="inline-flex items-center gap-2 rounded-[8px] border border-[#1C1C1B]/10 bg-[#EAEAE5] py-1.5 ps-3 pe-2 text-xs text-[#1C1C1B]"
                        >
                          <span className="max-w-[180px] truncate">{file.name}</span>
                          <span className="text-[11px] tabular-nums text-[#666661]">
                            {formatBytes(file.size)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`${copy.contact.form.removeFile} ${file.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[#666661] hover:bg-[#1C1C1B] hover:text-[#F1F1EE] transition-colors cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    data-cursor="explore"
                    className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-[#1C1C1B] px-7 py-3 text-sm font-medium text-[#F1F1EE] hover:bg-[#333330] transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.contact.form.submitBtn}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Calm Instagram Direct Message Panel */}
          <aside className="flex flex-col justify-between gap-7 rounded-[16px] border border-[#1C1C1B]/10 bg-[#EAEAE5]/75 p-6 text-[#1C1C1B] sm:p-9 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#1C1C1B]/10 pb-3.5">
                <span className="text-xs font-medium text-[#666661]">
                  {copy.contact.instagram.kicker}
                </span>
                <Instagram className="h-4 w-4 text-[#1C1C1B]" aria-hidden="true" />
              </div>

              <h2 className="text-2xl font-normal leading-snug text-[#1C1C1B] sm:text-[26px]">
                {copy.contact.instagram.headline}
              </h2>

              <p className="text-sm leading-relaxed text-[#595954]">
                {copy.contact.instagram.body}
              </p>

              <div className="rounded-[12px] border border-[#1C1C1B]/8 bg-[#F1F1EE] p-4">
                <p className="text-sm leading-relaxed text-[#1C1C1B]">
                  “{copy.contact.instagram.dmTemplate}”
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={copy.contact.instagram.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="explore"
                className="inline-flex w-full min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1B] px-5 py-3 text-sm font-medium text-[#F1F1EE] hover:bg-[#333330] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{copy.contact.instagram.openInstagramLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyDm}
                className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-[10px] border border-[#1C1C1B]/15 bg-[#F1F1EE] px-5 py-2.5 text-sm text-[#1C1C1B] hover:bg-[#E2E2DC] transition-colors cursor-pointer"
              >
                {copiedDm ? (
                  <>
                    <Check className="h-4 w-4 text-[#1C1C1B]" aria-hidden="true" />
                    <span>{copy.contact.instagram.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.contact.instagram.copyTemplateBtn}</span>
                  </>
                )}
              </button>

              <p className="pt-1 text-center text-xs text-[#666661]" dir="ltr">
                {copy.contact.instagram.handleDisplay}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
