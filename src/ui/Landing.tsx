import { ArrowUpRight, Info } from 'lucide-react';
import { DropZone } from './DropZone';

type Props = { onFiles: (files: File[]) => void; onSample: () => void; problem?: React.ReactNode };

export function Landing({ onFiles, onSample, problem }: Props) {
  return (
    <main className="page landing" id="main">
      <div className="intro-ledger">
        <div>
          <h1 className="display">Find the subscriptions you forgot you pay for.</h1>
          <p className="lead">
            See what repeats, check the original debits and decide what to keep. Start with a sample or use your own statement.
          </p>
          {problem}
          <DropZone onFiles={onFiles} onSample={onSample} />
        </div>
        <aside className="tearoff" aria-label="Example of a monthly charge">
          <p className="stub-heading">Sample statement <span>01 / 08</span></p>
          <h2>One gym membership</h2>
          <p className="hint">Eight monthly debits of ₹2,500</p>
          <div className="ticks" aria-hidden="true">
            {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'].map(m => <span key={m}>{m}</span>)}
          </div>
          <div className="stub-row"><span>Paid in 8 months</span><strong>₹20,000</strong></div>
          <div className="stub-row"><span>At the same rate</span><span>₹2,500 × 12</span></div>
          <div className="stub-total">₹30,000 <span>per year</span></div>
          <button type="button" className="inspect" onClick={onSample}>See the full sample <ArrowUpRight aria-hidden="true" /></button>
        </aside>
      </div>
      <p className="notice notice-spaced">
        <Info aria-hidden="true" />
        <span>Use at least 3 months of statements. A longer history can help spot less frequent payments.</span>
      </p>

      <div className="facts">
        <section>
          <h2>Nothing leaves your device</h2>
          <p>
            Your statement is read inside this browser tab. Dripcheck runs locally, even offline after the first load.{' '}
            <a href="#/privacy">See how to check this yourself.</a>
          </p>
        </section>
        <section>
          <h2>Every result shows its reason</h2>
          <p>No black box. Each charge says why it was flagged, like "charged around the 5th each month, 7 months in a row".</p>
        </section>
        <section>
          <h2>You decide</h2>
          <p>Mark each one Keep, Cancel or Not a subscription. Dripcheck never cancels anything. It shows you how.</p>
        </section>
      </div>

      <p className="hint footnote">
        Reads exports from HDFC, SBI, ICICI, Axis and Kotak, plus most card statements. If your file has another layout, you'll be asked
        which column is which. Not sure where to find the file?{' '}
        <a href="#/guides#download">Here's how to download one from your bank.</a>
      </p>
    </main>
  );
}
