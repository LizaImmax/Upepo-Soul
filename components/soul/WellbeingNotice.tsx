import { AlertCircle } from 'lucide-react';

/**
 * "Not therapy or medical advice" notice with crisis-support contacts.
 * `compact` is for the footer; the full version goes on sessions and practices pages.
 */
export default function WellbeingNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-sm text-gray-500">
        Upepo Soul offers wellbeing practices, not therapy or medical advice. If you are in crisis, call 999 or 112 (Kenya),
        Befrienders Kenya on 0722 178 177, or find a helpline near you at{' '}
        <a className="underline" href="https://findahelpline.com/ke" target="_blank" rel="noopener noreferrer">findahelpline.com</a>.
      </p>
    );
  }
  return (
    <aside
      aria-label="Wellbeing and crisis support"
      className="p-6 rounded-2xl border-2 border-amber-200 bg-amber-50 text-gray-800"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 flex-shrink-0 text-amber-600 mt-0.5" />
        <div className="space-y-2 text-sm leading-relaxed">
          <p className="font-semibold text-base">Not therapy or medical advice</p>
          <p>
            Soul Sessions and guided practices support everyday wellbeing. They aren&apos;t therapy, counselling or medical
            treatment, and our facilitators aren&apos;t acting as doctors or therapists. If you have a mental or physical health
            condition, talk to a qualified professional before starting, and keep following their advice.
          </p>
          <p className="font-semibold">If you are in crisis or thinking about harming yourself, please get help now:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Emergency services in Kenya: call <strong>999</strong> or <strong>112</strong>, or go to the nearest hospital.</li>
            <li>Befrienders Kenya (emotional support): <a className="underline" href="tel:+254722178177">0722 178 177</a> (not 24 hours; check their hours).</li>
            <li>
              Outside Kenya, or for other helplines:{' '}
              <a className="underline" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">findahelpline.com</a>.
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
