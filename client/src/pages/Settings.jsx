import React, { useState } from 'react';
import { PageHeader } from '../components/layout';
import Button from '../components/UI/Button.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Building02Icon,
  Clock01Icon,
  BitcoinCreditCardIcon,
  BitcoinShieldIcon,
  Notification02Icon,
  UsersIcon,
  AiSecurityIcon,
  Plug02Icon,
  DiamondIcon,
  Upload01Icon,
  SmartPhone01Icon,
  Globe02Icon,
  Home01Icon,
  Calendar03Icon,
  Alert01Icon,
  BubbleChatIcon,
  CheckmarkBadge01Icon,
  ToggleRightIcon,
  Edit02Icon,
  Cancel01Icon,
  Key01Icon,
  LockPasswordIcon,
  Delete02Icon,
  ArrowRight01Icon,
} from '@hugeicons/core-free-icons';

// ─── Shared primitives ───────────────────────────────────────────────────────

const CARD_CLASS =
  'rounded border border-[#EFEFEF] bg-white shadow-[0px_6px_10px_rgba(177,177,177,0.08),0px_1px_3px_rgba(0,0,0,0.02)]';
const INPUT_CLASS =
  'w-full text-sm rounded border border-gray-200 px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#118bb0]';
const LABEL_CLASS =
  'text-[11px] font-bold text-gray-500 uppercase tracking-widest';

function Field({ label, children, span = false }) {
  return (
    <div className={span ? 'md:col-span-2' : ''}>
      <label className={`${LABEL_CLASS} block mb-1.5`}>{label}</label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, type = 'text', placeholder, disabled }) {
  return (
    <input
      type={type}
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${INPUT_CLASS} disabled:bg-gray-50 disabled:text-gray-500`}
    />
  );
}

function Select({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${INPUT_CLASS} cursor-pointer`}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

function Toggle({ checked, onChange, label, description, compact = false }) {
  return (
    <div className={compact ? '' : 'flex items-start justify-between gap-4'}>
      {label && !compact && (
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          {description && (
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{description}</p>
          )}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label || 'toggle'}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 items-center h-[22px] w-[40px] rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#118bb0]/50 cursor-pointer ${
          checked ? 'bg-[#118bb0]' : 'bg-gray-200'
        }`}
      >
        <span
          className={`absolute top-[3px] h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200 ${
            checked ? 'left-[21px]' : 'left-[3px]'
          }`}
        />
      </button>
    </div>
  );
}

function SectionCard({ children, className = '' }) {
  return <div className={`${CARD_CLASS} p-5 ${className}`}>{children}</div>;
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-bold tracking-tight text-gray-900">{title}</h2>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

function SaveRow({ onSave, saving }) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <Button variant="outline" size="sm" onClick={() => {}}>
        Cancel
      </Button>
      <Button variant="primary" size="sm" loading={saving} onClick={onSave}>
        Save Changes
      </Button>
    </div>
  );
}

function PasswordInput({ value, onChange, placeholder }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${INPUT_CLASS} pr-9`}
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-[#118bb0] cursor-pointer"
      >
        <HugeiconsIcon icon={ToggleRightIcon} size={14} />
      </button>
    </div>
  );
}

// ─── Section 1: Clinic Profile ────────────────────────────────────────────────

const KENYA_COUNTIES = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu', 'Machakos', 'Kajiado', 'Uasin Gishu',
];

function ClinicProfileSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="Clinic Profile"
        subtitle="Official practice identity used on invoices, receipts, SHA claims, and patient communication."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Clinic Name" span>
              <TextInput value={data.clinicName} onChange={set('clinicName')} />
            </Field>
            <Field label="Phone Number">
              <TextInput value={data.phone} onChange={set('phone')} />
            </Field>
            <Field label="Email Address">
              <TextInput value={data.email} onChange={set('email')} />
            </Field>
            <Field label="Branch">
              <TextInput value={data.branch} onChange={set('branch')} />
            </Field>
            <Field label="KRA PIN">
              <TextInput value={data.kraPin} onChange={set('kraPin')} />
            </Field>
            <Field label="SHA Registration Number">
              <TextInput value={data.shaReg} onChange={set('shaReg')} />
            </Field>
            <Field label="County">
              <Select value={data.county} onChange={set('county')} options={KENYA_COUNTIES} />
            </Field>
            <Field label="Physical Address" span>
              <textarea
                value={data.address}
                onChange={(e) => set('address')(e.target.value)}
                rows={2}
                className={`${INPUT_CLASS} resize-none`}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <p className={`${LABEL_CLASS} mb-3`}>Clinic Logo</p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="h-16 w-16 rounded bg-[#f0f9fb] border border-[#c8e6f1] flex items-center justify-center text-[#118bb0] font-bold text-xl">
              AD
            </div>
            <div>
              <Button variant="outline" size="sm">
                <HugeiconsIcon icon={Upload01Icon} size={14} />
                Upload Logo
              </Button>
              <p className="text-xs text-gray-500 mt-1.5">
                PNG or SVG, square, minimum 256×256px. Used on invoices and the patient portal.
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 2: Business Hours ────────────────────────────────────────────────

const DAYS = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
];

function BusinessHoursSection({ data, setData, save }) {
  const updateDay = (key, patch) =>
    setData((d) => ({
      ...d,
      days: d.days.map((day) => (day.key === key ? { ...day, ...patch } : day)),
    }));

  return (
    <div>
      <SectionHeader
        title="Business Hours"
        subtitle="Operating hours per weekday, lunch break window, and holiday mode. Times shown in EAT."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="divide-y divide-gray-100">
            {DAYS.map(({ key, label }) => {
              const day = data.days.find((d) => d.key === key);
              return (
                <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3 min-w-[140px]">
                    <Toggle
                      compact
                      checked={day.open}
                      onChange={(v) => updateDay(key, { open: v })}
                    />
                    <span className={`text-sm font-medium ${day.open ? 'text-gray-900' : 'text-gray-400'}`}>
                      {label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={day.from}
                      disabled={!day.open}
                      onChange={(e) => updateDay(key, { from: e.target.value })}
                      className={`${INPUT_CLASS} disabled:bg-gray-50 disabled:text-gray-400 w-[130px]`}
                    />
                    <span className="text-gray-400 text-xs">to</span>
                    <input
                      type="time"
                      value={day.to}
                      disabled={!day.open}
                      onChange={(e) => updateDay(key, { to: e.target.value })}
                      className={`${INPUT_CLASS} disabled:bg-gray-50 disabled:text-gray-400 w-[130px]`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <Field label="Lunch Break Start">
              <input
                type="time"
                value={data.lunchStart}
                onChange={(e) => setData((d) => ({ ...d, lunchStart: e.target.value }))}
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Lunch Break End">
              <input
                type="time"
                value={data.lunchEnd}
                onChange={(e) => setData((d) => ({ ...d, lunchEnd: e.target.value }))}
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <Toggle
            checked={data.holidayMode}
            onChange={(v) => setData((d) => ({ ...d, holidayMode: v }))}
            label="Holiday Mode"
            description="When enabled, the online booking portal shows a closed notice and auto-replies SMS reminders with holiday hours."
          />
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 3: M-Pesa & Payments ─────────────────────────────────────────────

function MpesaSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="M-Pesa & Payments"
        subtitle="Safaricom Daraja 2.0 credentials for STK Push payments and C2B reconciliation."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Business Shortcode">
              <TextInput value={data.shortcode} onChange={set('shortcode')} />
            </Field>
            <Field label="Environment">
              <Select
                value={data.mode}
                onChange={set('mode')}
                options={['Test (Sandbox)', 'Live (Production)']}
              />
            </Field>
            <Field label="Consumer Key">
              <PasswordInput value={data.consumerKey} onChange={set('consumerKey')} />
            </Field>
            <Field label="Consumer Secret">
              <PasswordInput value={data.consumerSecret} onChange={set('consumerSecret')} />
            </Field>
            <Field label="STK Passkey">
              <PasswordInput value={data.passkey} onChange={set('passkey')} />
            </Field>
            <Field label="STK Callback URL" span>
              <TextInput value={data.callbackUrl} onChange={set('callbackUrl')} />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="space-y-4">
            <Toggle
              checked={data.testMode}
              onChange={set('testMode')}
              label="Test Mode"
              description="Route STK Push requests to the Daraja sandbox. No real charges apply."
            />
            <Toggle
              checked={data.reconcileMode}
              onChange={set('reconcileMode')}
              label="Auto-Reconcile Mode"
              description="Match C2B confirmation callbacks to open invoices nightly and auto-post payments."
            />
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 4: SHA & Insurance ────────────────────────────────────────────────

const INSURANCE_PANELS = ['Britam', 'AAR', 'CIC', 'Jubilee', 'Old Mutual'];

function ShaSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  const togglePanel = (name) =>
    setData((d) => ({
      ...d,
      panels: d.panels.map((p) => (p.name === name ? { ...p, enabled: !p.enabled } : p)),
    }));

  return (
    <div>
      <SectionHeader
        title="SHA & Insurance"
        subtitle="Social Health Authority integration and linked corporate insurance panels."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="SHA Facility Code">
              <TextInput value={data.facilityCode} onChange={set('facilityCode')} />
            </Field>
            <Field label="SHA API Key">
              <PasswordInput value={data.apiKey} onChange={set('apiKey')} />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <p className={`${LABEL_CLASS} mb-3`}>Linked Insurance Panels</p>
          <div className="divide-y divide-gray-100">
            {data.panels.map((panel) => (
              <div key={panel.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-[#fdf0f7] border border-[#f7d3e8] flex items-center justify-center">
                    <HugeiconsIcon icon={BitcoinShieldIcon} size={14} className="text-[#e8368f]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{panel.name}</p>
                    <p className="text-xs text-gray-500">
                      {panel.enabled ? `${panel.claims} open claims` : 'Disabled'}
                    </p>
                  </div>
                </div>
                <Toggle
                  compact
                  checked={panel.enabled}
                  onChange={() => togglePanel(panel.name)}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 5: Notifications & Reminders ─────────────────────────────────────

function NotificationsSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="Notifications & Reminders"
        subtitle="Automated patient messaging channels and internal alert triggers."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="SMS Reminder Lead Time (hours before appointment)">
              <input
                type="number"
                min="1"
                max="72"
                value={data.leadTime}
                onChange={(e) => set('leadTime')(Number(e.target.value))}
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Reminder Channel">
              <Select
                value={data.channel}
                onChange={set('channel')}
                options={['SMS (Twilio)', 'WhatsApp', 'Both']}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="space-y-4">
            <Toggle
              checked={data.smsReminders}
              onChange={set('smsReminders')}
              label="SMS Appointment Reminders"
              description="Send an automated SMS before each appointment using the lead time above."
            />
            <Toggle
              checked={data.whatsapp}
              onChange={set('whatsapp')}
              label="WhatsApp Notifications"
              description="Send reminders and confirmations through the WhatsApp Business API."
            />
            <Toggle
              checked={data.confirmationSms}
              onChange={set('confirmationSms')}
              label="Appointment Confirmation SMS"
              description="Ask patients to reply YES/NO to confirm attendance."
            />
            <Toggle
              checked={data.recall}
              onChange={set('recall')}
              label="Recall Notifications"
              description="Automatically message patients due for 6-month check-ups and cleanings."
            />
            <Toggle
              checked={data.lowStock}
              onChange={set('lowStock')}
              label="Low Stock Alerts"
              description="Notify inventory managers when items fall below reorder level."
            />
            <Toggle
              checked={data.paymentDue}
              onChange={set('paymentDue')}
              label="Payment Due Reminders"
              description="Send balance reminders to patients with unpaid or partially paid invoices."
            />
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 6: User Roles & Permissions ──────────────────────────────────────

const PERMISSION_MODULES = ['Patients', 'Invoices', 'Appointments', 'Reports', 'Settings'];

const INITIAL_ROLES = [
  {
    id: 'admin',
    name: 'Admin',
    users: 2,
    permissions: { Patients: true, Invoices: true, Appointments: true, Reports: true, Settings: true },
  },
  {
    id: 'dentist',
    name: 'Dentist',
    users: 3,
    permissions: { Patients: true, Invoices: false, Appointments: true, Reports: true, Settings: false },
  },
  {
    id: 'receptionist',
    name: 'Receptionist',
    users: 2,
    permissions: { Patients: true, Invoices: true, Appointments: true, Reports: false, Settings: false },
  },
  {
    id: 'nurse',
    name: 'Nurse',
    users: 1,
    permissions: { Patients: true, Invoices: false, Appointments: true, Reports: false, Settings: false },
  },
  {
    id: 'accountant',
    name: 'Accountant',
    users: 1,
    permissions: { Patients: false, Invoices: true, Appointments: false, Reports: true, Settings: false },
  },
];

function RolesSection({ save }) {
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const togglePermission = (roleId, module) =>
    setRoles((rs) =>
      rs.map((r) =>
        r.id === roleId
          ? { ...r, permissions: { ...r.permissions, [module]: !r.permissions[module] } }
          : r,
      ),
    );

  return (
    <div>
      <SectionHeader
        title="User Roles & Permissions"
        subtitle="Control what each staff role can access. Permission changes apply immediately after saving."
      />
      <SectionCard className="overflow-x-auto">
        <table className="w-full min-w-[560px]">
          <thead>
            <tr>
              <th className={`${LABEL_CLASS} text-left pb-3 pr-4`}>Role</th>
              <th className={`${LABEL_CLASS} text-left pb-3 pr-4`}>Users</th>
              {PERMISSION_MODULES.map((m) => (
                <th key={m} className={`${LABEL_CLASS} text-center pb-3`}>
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {roles.map((role) => (
              <tr key={role.id}>
                <td className="py-3 pr-4 text-sm font-medium text-gray-900 whitespace-nowrap">
                  {role.name}
                </td>
                <td className="py-3 pr-4 text-sm text-gray-500 tabular-nums">{role.users}</td>
                {PERMISSION_MODULES.map((m) => (
                  <td key={m} className="py-3 text-center">
                    <div className="flex justify-center">
                      <Toggle
                        compact
                        checked={role.permissions[m]}
                        onChange={() => togglePermission(role.id, m)}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 7: Security ──────────────────────────────────────────────────────

const LOGIN_ACTIVITY = [
  { id: 1, device: 'MacBook Pro — Safari 17', location: 'Nairobi, KE', ip: '197.248.14.22', time: 'Today, 08:42', status: 'Active session' },
  { id: 2, device: 'iPhone 15 — Smilux App', location: 'Nairobi, KE', ip: '197.248.14.22', time: 'Today, 07:15', status: 'Active session' },
  { id: 3, device: 'Windows 11 — Chrome', location: 'Nairobi, KE', ip: '41.90.64.7', time: 'Yesterday, 18:03', status: 'Signed out' },
  { id: 4, device: 'MacBook Pro — Safari 17', location: 'Nairobi, KE', ip: '197.248.14.22', time: 'Yesterday, 08:31', status: 'Expired' },
  { id: 5, device: 'iPad Air — Safari', location: 'Kiambu, KE', ip: '105.160.3.88', time: '07 Nov, 12:10', status: 'Expired' },
];

function SecuritySection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="Security"
        subtitle="Account credentials, two-factor authentication, and session controls."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Current Password">
              <PasswordInput value={data.currentPassword} onChange={set('currentPassword')} placeholder="Enter current password" />
            </Field>
            <Field label="New Password">
              <PasswordInput value={data.newPassword} onChange={set('newPassword')} placeholder="Minimum 8 characters" />
            </Field>
            <Field label="Confirm New Password" span>
              <PasswordInput value={data.confirmPassword} onChange={set('confirmPassword')} placeholder="Repeat new password" />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="space-y-4">
            <Toggle
              checked={data.twoFactor}
              onChange={set('twoFactor')}
              label="Two-Factor Authentication"
              description="Require an OTP code sent via SMS on every sign-in."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <Field label="Session Timeout">
                <Select
                  value={data.sessionTimeout}
                  onChange={set('sessionTimeout')}
                  options={['15 minutes', '30 minutes', '1 hour', '4 hours', '8 hours']}
                />
              </Field>
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <p className={`${LABEL_CLASS} mb-3`}>Login Activity</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className={`${LABEL_CLASS} text-left pb-2 pr-4`}>Device</th>
                  <th className={`${LABEL_CLASS} text-left pb-2 pr-4`}>Location</th>
                  <th className={`${LABEL_CLASS} text-left pb-2 pr-4`}>IP Address</th>
                  <th className={`${LABEL_CLASS} text-left pb-2 pr-4`}>Time</th>
                  <th className={`${LABEL_CLASS} text-left pb-2`}>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {LOGIN_ACTIVITY.map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-2.5 pr-4 text-sm text-gray-900 whitespace-nowrap">{entry.device}</td>
                    <td className="py-2.5 pr-4 text-sm text-gray-500 whitespace-nowrap">{entry.location}</td>
                    <td className="py-2.5 pr-4 text-sm text-gray-500 tabular-nums">{entry.ip}</td>
                    <td className="py-2.5 pr-4 text-sm text-gray-500 whitespace-nowrap">{entry.time}</td>
                    <td className="py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                          entry.status === 'Active session'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {entry.status === 'Active session' && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 8: Integrations ──────────────────────────────────────────────────

function IntegrationRow({ name, description, icon, masked, enabled, onToggle, status }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3 min-w-0">
        <div className="h-9 w-9 rounded bg-[#f0f9fb] border border-[#c8e6f1] flex items-center justify-center shrink-0">
          <HugeiconsIcon icon={icon} size={16} className="text-[#118bb0]" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-medium text-gray-900">{name}</p>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                enabled
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${enabled ? 'bg-emerald-500' : 'bg-gray-400'}`} />
              {status}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            {description}
            {masked && (
              <code className="ml-1 rounded bg-gray-50 border border-gray-100 px-1 py-0.5 text-[11px] text-gray-600">
                {masked}
              </code>
            )}
          </p>
        </div>
      </div>
      <div className="shrink-0">
        <Toggle compact checked={enabled} onChange={onToggle} />
      </div>
    </div>
  );
}

function IntegrationsSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="Integrations"
        subtitle="Third-party services connected to your workspace."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="KRA eTIMS TIN">
              <TextInput value={data.tin} onChange={set('tin')} />
            </Field>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="divide-y divide-gray-100">
            <IntegrationRow
              name="KRA eTIMS"
              description="Electronic Tax Invoice Management System for KRA-compliant invoice signing."
              icon={CheckmarkBadge01Icon}
              enabled={data.etims}
              onToggle={set('etims')}
              status={data.etims ? 'Connected' : 'Disabled'}
            />
            <IntegrationRow
              name="Twilio SMS"
              description="Outbound SMS gateway for reminders. Account SID:"
              masked="AC••••••••••••3f9a"
              icon={SmartPhone01Icon}
              enabled={data.twilio}
              onToggle={set('twilio')}
              status={data.twilio ? 'Connected' : 'Disabled'}
            />
            <IntegrationRow
              name="WhatsApp Business API"
              description="Meta Cloud API for patient messaging. Token:"
              masked="EAAG••••••••••7c2d"
              icon={BubbleChatIcon}
              enabled={data.whatsappApi}
              onToggle={set('whatsappApi')}
              status={data.whatsappApi ? 'Connected' : 'Disabled'}
            />
          </div>
        </SectionCard>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Section 9: Billing & Subscription ────────────────────────────────────────

const USAGE = [
  { label: 'Branches', used: 1, total: 3, unit: 'of 3' },
  { label: 'Staff', used: 8, total: 10, unit: 'of 10' },
  { label: 'Patients', used: 1082, total: 2000, unit: 'of 2,000' },
];

function BillingSection({ data, setData, save }) {
  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  return (
    <div>
      <SectionHeader
        title="Billing & Subscription"
        subtitle="Your Smilux plan, usage limits, and billing contact."
      />
      <div className="space-y-5">
        <SectionCard>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#118bb0] to-[#1c2536] flex items-center justify-center">
                <HugeiconsIcon icon={DiamondIcon} size={22} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-base font-bold text-gray-900">Pro Plan</p>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#f0f9fb] text-[#118bb0] border border-[#c8e6f1]">
                    Active
                  </span>
                </div>
                <p className="text-sm text-gray-500">KES 4,999 / month · renews 01 Dec 2026</p>
              </div>
            </div>
            <Button variant="primary" size="sm">
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              Upgrade to Enterprise
            </Button>
          </div>
        </SectionCard>

        <SectionCard>
          <p className={`${LABEL_CLASS} mb-4`}>Usage This Month</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {USAGE.map((u) => {
              const pct = Math.min(100, Math.round((u.used / u.total) * 100));
              return (
                <div key={u.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-900">{u.label}</span>
                    <span className="text-xs text-gray-500 tabular-nums">
                      {u.used.toLocaleString()} {u.unit}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#118bb0] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Billing Contact Name">
              <TextInput value={data.billingName} onChange={set('billingName')} />
            </Field>
            <Field label="Billing Email">
              <TextInput value={data.billingEmail} onChange={set('billingEmail')} />
            </Field>
            <Field label="Payment Method">
              <Select
                value={data.billingMethod}
                onChange={set('billingMethod')}
                options={['M-Pesa (Paybill 174379)', 'Card (Visa •••• 4218)']}
              />
            </Field>
            <Field label="Next Billing Date">
              <input
                type="date"
                value={data.nextBillingDate}
                onChange={(e) => set('nextBillingDate')(e.target.value)}
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        </SectionCard>

        <div className={`${CARD_CLASS} border-rose-200 p-5`}>
          <p className="text-sm font-bold text-rose-600 mb-1">Danger Zone</p>
          <p className="text-xs text-gray-500 mb-4">
            Cancelling the subscription disables the workspace at the end of the current billing period.
            Data is retained for 30 days before permanent deletion.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="destructive" size="sm">
              <HugeiconsIcon icon={Cancel01Icon} size={14} />
              Cancel Subscription
            </Button>
            <Button variant="outline" size="sm">
              <HugeiconsIcon icon={Delete02Icon} size={14} />
              Request Data Export
            </Button>
          </div>
        </div>
      </div>
      <SaveRow onSave={save} />
    </div>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────

const NAV_SECTIONS = [
  { id: 'clinic', label: 'Clinic Profile', icon: Building02Icon, component: ClinicProfileSection },
  { id: 'hours', label: 'Business Hours', icon: Clock01Icon, component: BusinessHoursSection },
  { id: 'mpesa', label: 'M-Pesa & Payments', icon: BitcoinCreditCardIcon, component: MpesaSection },
  { id: 'sha', label: 'SHA & Insurance', icon: BitcoinShieldIcon, component: ShaSection },
  { id: 'notifications', label: 'Notifications', icon: Notification02Icon, component: NotificationsSection },
  { id: 'roles', label: 'User Roles', icon: UsersIcon, component: RolesSection },
  { id: 'security', label: 'Security', icon: AiSecurityIcon, component: SecuritySection },
  { id: 'integrations', label: 'Integrations', icon: Plug02Icon, component: IntegrationsSection },
  { id: 'billing', label: 'Billing & Plans', icon: DiamondIcon, component: BillingSection },
];

const INITIAL_CLINIC = {
  clinicName: 'Avicena Dental Practice',
  branch: 'Nairobi Main Branch',
  phone: '+254 712 345 678',
  email: 'info@avicena.co.ke',
  address: 'Ground Floor, Avicena Plaza, Argwings Kodhek Road, Kilimani',
  kraPin: 'P051234567M',
  shaReg: 'SHA-KE-00412',
  county: 'Nairobi',
};

const INITIAL_HOURS = {
  days: [
    { key: 'mon', open: true, from: '08:00', to: '18:00' },
    { key: 'tue', open: true, from: '08:00', to: '18:00' },
    { key: 'wed', open: true, from: '08:00', to: '18:00' },
    { key: 'thu', open: true, from: '08:00', to: '18:00' },
    { key: 'fri', open: true, from: '08:00', to: '17:00' },
    { key: 'sat', open: true, from: '09:00', to: '14:00' },
    { key: 'sun', open: false, from: '09:00', to: '13:00' },
  ],
  lunchStart: '13:00',
  lunchEnd: '14:00',
  holidayMode: false,
};

const INITIAL_MPESA = {
  shortcode: '174379',
  consumerKey: '••••••••••••Xf3k',
  consumerSecret: '••••••••••••9bQ2',
  passkey: '••••••••••••c7Mx',
  callbackUrl: 'https://api.smilux.co.ke/api/payments/mpesa/callback',
  mode: 'Test (Sandbox)',
  testMode: true,
  reconcileMode: true,
};

const INITIAL_SHA = {
  facilityCode: 'SHA-FAC-00412',
  apiKey: '••••••••••••7dK1',
  panels: [
    { name: 'Britam', enabled: true, claims: 12 },
    { name: 'AAR', enabled: true, claims: 7 },
    { name: 'CIC', enabled: true, claims: 4 },
    { name: 'Jubilee', enabled: false, claims: 0 },
    { name: 'Old Mutual', enabled: false, claims: 0 },
  ],
};

const INITIAL_NOTIFICATIONS = {
  smsReminders: true,
  leadTime: 24,
  whatsapp: true,
  channel: 'Both',
  confirmationSms: true,
  recall: true,
  lowStock: true,
  paymentDue: true,
};

const INITIAL_SECURITY = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  twoFactor: true,
  sessionTimeout: '30 minutes',
};

const INITIAL_INTEGRATIONS = {
  tin: 'P051234567M',
  etims: true,
  twilio: true,
  whatsappApi: true,
};

const INITIAL_BILLING = {
  billingName: 'Wanjiru Mwangi',
  billingEmail: 'finance@avicena.co.ke',
  billingMethod: 'M-Pesa (Paybill 174379)',
  nextBillingDate: '2026-12-01',
};

const STATE_BY_SECTION = {
  clinic: INITIAL_CLINIC,
  hours: INITIAL_HOURS,
  mpesa: INITIAL_MPESA,
  sha: INITIAL_SHA,
  notifications: INITIAL_NOTIFICATIONS,
  roles: null,
  security: INITIAL_SECURITY,
  integrations: INITIAL_INTEGRATIONS,
  billing: INITIAL_BILLING,
};

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('clinic');
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [clinic, setClinic] = useState(INITIAL_CLINIC);
  const [hours, setHours] = useState(INITIAL_HOURS);
  const [mpesa, setMpesa] = useState(INITIAL_MPESA);
  const [sha, setSha] = useState(INITIAL_SHA);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [security, setSecurity] = useState(INITIAL_SECURITY);
  const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS);
  const [billing, setBilling] = useState(INITIAL_BILLING);

  const stateSetters = {
    clinic: [clinic, setClinic],
    hours: [hours, setHours],
    mpesa: [mpesa, setMpesa],
    sha: [sha, setSha],
    notifications: [notifications, setNotifications],
    roles: [null, () => {}],
    security: [security, setSecurity],
    integrations: [integrations, setIntegrations],
    billing: [billing, setBilling],
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 2000);
    }, 700);
  };

  const ActiveComponent = NAV_SECTIONS.find((s) => s.id === activeSection)?.component;

  return (
    <div className="w-full">
      <PageHeader
        title="Settings"
        showLearn={true}
        learnLabel="Learn"
        learnTooltip="Learn more about workspace settings"
        primaryAction={{
          label: 'Save Changes',
          onClick: handleSave,
          loading: saving,
        }}
        moreActions={[
          {
            id: 'import',
            label: 'Export Settings',
            icon: Upload01Icon,
            iconPosition: 'right',
            onClick: () => {},
          },
          {
            id: 'reset',
            label: 'Reset to Defaults',
            onClick: () => {},
          },
        ]}
      >
        {savedFlash && (
          <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3 py-2 w-fit">
            <HugeiconsIcon icon={CheckmarkBadge01Icon} size={15} />
            Changes saved successfully.
          </div>
        )}
      </PageHeader>

      <div className="flex flex-col lg:flex-row gap-2 px-3 mb-8">
        {/* Left Vertical Nav */}
        <nav className="w-full lg:w-60 shrink-0" aria-label="Settings sections">
          <div className={`${CARD_CLASS} sticky  top-14 `}>
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible no-scrollbar">
              {NAV_SECTIONS.map(({ id, label, icon: Icon }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveSection(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded text-sm font-medium whitespace-nowrap lg:whitespace-normal text-left transition-colors cursor-pointer border-l-2 ${
                      isActive
                        ? 'bg-[#f0f9fb] text-[#118bb0] border-l-2 border-[#118bb0]'
                        : 'text-gray-600 hover:bg-gray-50 border-l-2 border-transparent'
                    }`}
                  >
                    <HugeiconsIcon
                      icon={Icon}
                      size={16}
                      className={isActive ? 'text-[#118bb0]' : 'text-gray-400'}
                    />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Right Content Panel */}
        <div className="flex-1 min-w-0">
          {ActiveComponent && (
            <ActiveComponent
              data={stateSetters[activeSection][0]}
              setData={stateSetters[activeSection][1]}
              save={handleSave}
              saving={saving}
            />
          )}
        </div>
      </div>
    </div>
  );
}
