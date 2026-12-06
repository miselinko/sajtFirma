import { useState } from 'react'
import type { FormEvent } from 'react'
import { brand } from '../brand'
import { buildBrief, interests, mailtoForBrief } from '../content'
import { team } from '../team'
import { Arrow } from './icons'

export function Contact() {
  const [brief, setBrief] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const contacts = team.filter(member => member.contact)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const company = String(data.get('company') || '')
    const text = buildBrief(String(data.get('name') || ''), company, String(data.get('interest') || ''), String(data.get('details') || ''))
    const { href, truncated } = mailtoForBrief(brand.email, 'Project inquiry: ' + company.trim(), text)
    setBrief(text)
    setCopyStatus('')
    if (truncated) {
      try { await navigator.clipboard.writeText(text); setCopyStatus('Your description is long, so it was copied to the clipboard. Paste it into the email.') }
      catch { setCopyStatus('Your description is too long for an email link. Copy it from the field above into the email.') }
    }
    window.location.href = href
  }

  async function copy() {
    try { await navigator.clipboard.writeText(brief); setCopyStatus('Copied to clipboard.') }
    catch { setCopyStatus('Copy the text manually from the field above.') }
  }

  return (
    <section id="contact" className="section section-dark contact">
      <div className="shell contact-layout">
        <div className="contact-intro" data-reveal>
          <p className="kicker">Contact</p>
          <h2>Tell us what<br />you are building.</h2>
          <p className="section-lead">Where you need support, what is already in place and what a good outcome looks like. A short description is enough to start.</p>
          <a className="contact-email" href={'mailto:' + brand.email}>{brand.email} <Arrow diagonal /></a>
          {contacts.map(member => (
            <div key={member.name} className="contact-person">
              <span className="member-initials" aria-hidden="true">{member.initials}</span>
              <p>
                <strong>{member.name}</strong>
                <span>{member.role}</span>
                <a className="text-link text-link-light" href={member.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <Arrow diagonal /><span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
                </a>
              </p>
            </div>
          ))}
        </div>
        <form onSubmit={send} className="brief-form" data-reveal>
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Company<input name="company" autoComplete="organization" required maxLength={120} /></label>
          </div>
          <label>Area of interest
            <select name="interest" required defaultValue="">
              <option value="" disabled>Select an area</option>
              {interests.map(interest => <option key={interest}>{interest}</option>)}
            </select>
          </label>
          <label>What are you working on?
            <textarea name="details" required rows={5} maxLength={1500} placeholder="Project, scope, timeline or technical challenge…" />
          </label>
          <button className="button button-signal" type="submit">Write email <Arrow diagonal /></button>
          <p className="form-note">Opens a ready-made message in your email app. Nothing is stored or sent by this website.</p>
          {brief && (
            <div className="brief-result">
              <label>Email app didn't open? Send this to {brand.email}
                <textarea value={brief} readOnly rows={7} />
              </label>
              <button type="button" className="button button-ghost" onClick={copy}>Copy text</button>
              <p role="status">{copyStatus}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
