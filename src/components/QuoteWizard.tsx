import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Pencil, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  formatBirthDate,
  formatUsd,
  maskUsDate,
  parseIncome,
  quoteMessage,
  validBirthDate,
  validEmail,
  validZip,
  whatsappLink,
} from '../content';
import type { QuoteMember, SiteCopy } from '../content';

const MAX_MEMBERS = 6;
const HEAD_OF_HOUSEHOLD_MIN_AGE = 18;
const MEMBER_COUNTS = [1, 2, 3, 4, 5, 6] as const;

type MemberField = keyof QuoteMember;
type FieldErrors = Partial<Record<MemberField, string>>;

function emptyMember(): QuoteMember {
  return {
    firstName: '',
    lastName: '',
    birthDate: '',
    zipCode: '',
    email: '',
    annualIncome: '',
  };
}

export function QuoteWizard({ t }: { t: SiteCopy }) {
  const q = t.quote;
  const [memberCount, setMemberCount] = useState(1);
  const [members, setMembers] = useState<QuoteMember[]>(() => Array.from({ length: MAX_MEMBERS }, emptyMember));
  // step 0 = select count, 1..memberCount = member forms, memberCount + 1 = summary
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedLink, setPreparedLink] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPreparedLink('');
    setErrors({});
  }, [t]);

  const totalSteps = memberCount + 2;
  const isSummaryStep = step === memberCount + 1;
  const memberIndex = step - 1;
  const isPrimaryMember = memberIndex === 0;
  const activeMembers = members.slice(0, memberCount);
  const progressPercent = Math.round(((step + 1) / totalSteps) * 100);

  const scrollPanelIntoView = () => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 76 || rect.top > window.innerHeight * 0.45) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToStep = (nextStep: number) => {
    setErrors({});
    setStep(nextStep);
    window.requestAnimationFrame(scrollPanelIntoView);
  };

  const handleMemberCountChange = (count: number) => {
    setMemberCount(count);
    setPreparedLink('');
    if (step > count + 1) {
      setStep(count + 1);
    }
  };

  const updateMemberField = (index: number, field: MemberField, rawValue: string) => {
    const value =
      field === 'zipCode'
        ? rawValue.replace(/\D/g, '').slice(0, 5)
        : field === 'birthDate'
          ? maskUsDate(rawValue)
          : rawValue;
    setMembers(prev => prev.map((member, i) => (i === index ? { ...member, [field]: value } : member)));
    setPreparedLink('');
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateMember = (member: QuoteMember, primary: boolean): FieldErrors => {
    const next: FieldErrors = {};
    if (!member.firstName.trim()) next.firstName = q.errors.required;
    if (!member.lastName.trim()) next.lastName = q.errors.required;
    if (!member.birthDate) {
      next.birthDate = q.errors.required;
    } else if (!validBirthDate(member.birthDate, 0)) {
      next.birthDate = q.errors.birthDate;
    } else if (primary && !validBirthDate(member.birthDate, HEAD_OF_HOUSEHOLD_MIN_AGE)) {
      next.birthDate = q.errors.birthDateAdult;
    }
    if (primary) {
      const zip = member.zipCode ?? '';
      const email = member.email ?? '';
      const income = member.annualIncome ?? '';
      if (!zip.trim()) {
        next.zipCode = q.errors.required;
      } else if (!validZip(zip)) {
        next.zipCode = q.errors.zipCode;
      }
      if (!email.trim()) {
        next.email = q.errors.required;
      } else if (!validEmail(email)) {
        next.email = q.errors.email;
      }
      if (!income.trim()) {
        next.annualIncome = q.errors.required;
      } else if (parseIncome(income) === null) {
        next.annualIncome = q.errors.income;
      }
    }
    return next;
  };

  const handleCountSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToStep(1);
  };

  const handleMemberSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentMember = members[memberIndex];
    const nextErrors = validateMember(currentMember, isPrimaryMember);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldOrder: MemberField[] = isPrimaryMember
        ? ['firstName', 'lastName', 'birthDate', 'zipCode', 'email', 'annualIncome']
        : ['firstName', 'lastName', 'birthDate'];
      const firstErrorField = fieldOrder.find(key => nextErrors[key]);
      if (firstErrorField) {
        document.getElementById(`quote-m${step}-${firstErrorField}`)?.focus();
      }
      return;
    }
    goToStep(step + 1);
  };

  const handleSendWhatsApp = () => {
    const url = whatsappLink(quoteMessage(t, activeMembers));
    setPreparedLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const stepLabel =
    step === 0
      ? q.stepMembers
      : isSummaryStep
        ? q.stepSummary
        : q.stepMember.replace('{n}', String(step));

  const stepCounterText = q.stepOf
    .replace('{current}', String(step + 1))
    .replace('{total}', String(totalSteps));

  return (
    <section id="cotizacion" className="section quote-section">
      <div className="container quote-layout">
        <div className="section-heading quote-heading">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {q.eyebrow}
          </p>
          <h2>{q.title}</h2>
          <p>{q.description}</p>
        </div>

        <div className="quote-panel" ref={panelRef}>
          <div className="quote-progress">
            <div className="quote-progress-top">
              <span className="quote-step-count">{stepCounterText}</span>
              <span className="quote-step-name">{stepLabel}</span>
            </div>
            <div
              className="quote-progress-track"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={totalSteps}
              aria-valuenow={step + 1}
              aria-label={stepCounterText}
            >
              <span className="quote-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="quote-step-dots" aria-hidden="true">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i < step
                      ? 'quote-dot quote-dot--done'
                      : i === step
                        ? 'quote-dot quote-dot--active'
                        : 'quote-dot'
                  }
                />
              ))}
            </div>
          </div>

          {step === 0 && (
            <form className="quote-step-body" onSubmit={handleCountSubmit}>
              <fieldset className="quote-fieldset">
                <legend>
                  <Users size={21} aria-hidden="true" />
                  <span>{q.countTitle}</span>
                </legend>
                <p className="quote-helper">{q.countHint}</p>
                <div className="member-count-grid">
                  {MEMBER_COUNTS.map(count => (
                    <label
                      key={count}
                      className={memberCount === count ? 'member-count-option member-count-option--selected' : 'member-count-option'}
                    >
                      <input
                        type="radio"
                        name="memberCount"
                        value={count}
                        checked={memberCount === count}
                        onChange={() => handleMemberCountChange(count)}
                      />
                      <strong>{count}</strong>
                      <span>{count === 1 ? q.memberSingular : q.memberPlural}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="quote-actions quote-actions--end">
                <button type="submit" className="button button--primary">
                  {q.next}
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step >= 1 && step <= memberCount && (
            <form className="quote-step-body" onSubmit={handleMemberSubmit} noValidate>
              <div className="quote-step-header">
                <div>
                  <h3>{q.memberTitle.replace('{n}', String(step))}</h3>
                  <p>{isPrimaryMember ? q.memberSubtitlePrimary : q.memberSubtitleAdditional}</p>
                </div>
              </div>

              <div className="quote-fields-grid">
                <div className="form-field">
                  <label htmlFor={`quote-m${step}-firstName`}>{q.firstName}</label>
                  <input
                    id={`quote-m${step}-firstName`}
                    name={`member-${step}-firstName`}
                    type="text"
                    autoComplete={isPrimaryMember ? 'given-name' : 'off'}
                    maxLength={60}
                    value={members[memberIndex].firstName}
                    onChange={event => updateMemberField(memberIndex, 'firstName', event.target.value)}
                    placeholder={q.firstNamePlaceholder}
                    aria-invalid={Boolean(errors.firstName) || undefined}
                    aria-describedby={errors.firstName ? `quote-m${step}-firstName-error` : undefined}
                  />
                  {errors.firstName && (
                    <span id={`quote-m${step}-firstName-error`} role="alert" className="form-error">
                      {errors.firstName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor={`quote-m${step}-lastName`}>{q.lastName}</label>
                  <input
                    id={`quote-m${step}-lastName`}
                    name={`member-${step}-lastName`}
                    type="text"
                    autoComplete={isPrimaryMember ? 'family-name' : 'off'}
                    maxLength={60}
                    value={members[memberIndex].lastName}
                    onChange={event => updateMemberField(memberIndex, 'lastName', event.target.value)}
                    placeholder={q.lastNamePlaceholder}
                    aria-invalid={Boolean(errors.lastName) || undefined}
                    aria-describedby={errors.lastName ? `quote-m${step}-lastName-error` : undefined}
                  />
                  {errors.lastName && (
                    <span id={`quote-m${step}-lastName-error`} role="alert" className="form-error">
                      {errors.lastName}
                    </span>
                  )}
                </div>

                <div className={isPrimaryMember ? 'form-field' : 'form-field quote-field-wide'}>
                  <label htmlFor={`quote-m${step}-birthDate`}>{q.birthDate}</label>
                  <input
                    id={`quote-m${step}-birthDate`}
                    name={`member-${step}-birthDate`}
                    type="text"
                    inputMode="numeric"
                    autoComplete={isPrimaryMember ? 'bday' : 'off'}
                    maxLength={10}
                    value={members[memberIndex].birthDate}
                    onChange={event => updateMemberField(memberIndex, 'birthDate', event.target.value)}
                    placeholder={q.birthDatePlaceholder}
                    aria-invalid={Boolean(errors.birthDate) || undefined}
                    aria-describedby={errors.birthDate ? `quote-m${step}-birthDate-error` : `quote-m${step}-birthDate-hint`}
                  />
                  {errors.birthDate ? (
                    <span id={`quote-m${step}-birthDate-error`} role="alert" className="form-error">
                      {errors.birthDate}
                    </span>
                  ) : (
                    <span id={`quote-m${step}-birthDate-hint`} className="quote-field-hint">
                      {isPrimaryMember ? q.birthDateAdultHint : q.birthDateHint}
                    </span>
                  )}
                </div>

                {isPrimaryMember && (
                  <>
                    <div className="form-field">
                      <label htmlFor={`quote-m${step}-zipCode`}>{q.zipCode}</label>
                      <input
                        id={`quote-m${step}-zipCode`}
                        name={`member-${step}-zipCode`}
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={5}
                        value={members[memberIndex].zipCode ?? ''}
                        onChange={event => updateMemberField(memberIndex, 'zipCode', event.target.value)}
                        placeholder={q.zipPlaceholder}
                        aria-invalid={Boolean(errors.zipCode) || undefined}
                        aria-describedby={errors.zipCode ? `quote-m${step}-zipCode-error` : undefined}
                      />
                      {errors.zipCode && (
                        <span id={`quote-m${step}-zipCode-error`} role="alert" className="form-error">
                          {errors.zipCode}
                        </span>
                      )}
                    </div>

                    <div className="form-field quote-field-wide">
                      <label htmlFor={`quote-m${step}-email`}>{q.email}</label>
                      <input
                        id={`quote-m${step}-email`}
                        name={`member-${step}-email`}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={120}
                        value={members[memberIndex].email ?? ''}
                        onChange={event => updateMemberField(memberIndex, 'email', event.target.value)}
                        placeholder={q.emailPlaceholder}
                        aria-invalid={Boolean(errors.email) || undefined}
                        aria-describedby={errors.email ? `quote-m${step}-email-error` : undefined}
                      />
                      {errors.email && (
                        <span id={`quote-m${step}-email-error`} role="alert" className="form-error">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="form-field quote-field-wide">
                      <label htmlFor={`quote-m${step}-annualIncome`}>{q.income}</label>
                      <input
                        id={`quote-m${step}-annualIncome`}
                        name={`member-${step}-annualIncome`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        maxLength={18}
                        value={members[memberIndex].annualIncome ?? ''}
                        onChange={event => updateMemberField(memberIndex, 'annualIncome', event.target.value)}
                        placeholder={q.incomePlaceholder}
                        aria-invalid={Boolean(errors.annualIncome) || undefined}
                        aria-describedby={errors.annualIncome ? `quote-m${step}-income-error` : `quote-m${step}-income-hint`}
                      />
                      {errors.annualIncome ? (
                        <span id={`quote-m${step}-income-error`} role="alert" className="form-error">
                          {errors.annualIncome}
                        </span>
                      ) : (
                        <span id={`quote-m${step}-income-hint`} className="quote-field-hint">
                          {q.incomeHint}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="quote-actions">
                <button type="button" className="button button--outline" onClick={() => goToStep(step - 1)}>
                  <ArrowLeft size={19} aria-hidden="true" />
                  {q.back}
                </button>
                <button type="submit" className="button button--primary">
                  {step === memberCount ? q.review : q.next}
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {isSummaryStep && (
            <div className="quote-step-body">
              <div className="quote-step-header">
                <div>
                  <h3>{q.summaryTitle}</h3>
                  <p>{q.summaryText}</p>
                </div>
              </div>

              <div className="quote-summary-list">
                {activeMembers.map((member, index) => (
                  <article className="quote-summary-card" key={index}>
                    <div className="quote-summary-card-head">
                      <h4>{q.stepMember.replace('{n}', String(index + 1))}</h4>
                      <button type="button" className="quote-edit-button" onClick={() => goToStep(index + 1)}>
                        <Pencil size={15} aria-hidden="true" />
                        {q.edit}
                      </button>
                    </div>
                    <dl className="quote-summary-dl">
                      <div>
                        <dt>{q.waName}</dt>
                        <dd>{`${member.firstName.trim()} ${member.lastName.trim()}`}</dd>
                      </div>
                      <div>
                        <dt>{q.birthDate}</dt>
                        <dd>{formatBirthDate(member.birthDate)}</dd>
                      </div>
                      {index === 0 && (
                        <>
                          <div>
                            <dt>{q.zipCode}</dt>
                            <dd>{(member.zipCode ?? '').trim()}</dd>
                          </div>
                          <div>
                            <dt>{q.email}</dt>
                            <dd>{(member.email ?? '').trim()}</dd>
                          </div>
                          <div>
                            <dt>{q.income}</dt>
                            <dd>{formatUsd(parseIncome(member.annualIncome ?? '') ?? 0)}</dd>
                          </div>
                        </>
                      )}
                    </dl>
                  </article>
                ))}
              </div>

              <p className="privacy-note">{q.privacy}</p>

              <div className="quote-actions quote-actions--summary">
                <button type="button" className="button button--outline" onClick={() => goToStep(memberCount)}>
                  <ArrowLeft size={19} aria-hidden="true" />
                  {q.back}
                </button>
                <button type="button" className="button button--whatsapp" onClick={handleSendWhatsApp}>
                  <MessageCircle size={21} aria-hidden="true" />
                  {q.submit}
                </button>
              </div>

              {preparedLink && (
                <div className="form-status" role="status">
                  <CheckCircle2 size={21} aria-hidden="true" />
                  <div>
                    {q.opened}
                    <br />
                    <a href={preparedLink} target="_blank" rel="noopener noreferrer">
                      {q.fallback}
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
