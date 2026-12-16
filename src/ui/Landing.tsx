import { Check, Dumbbell, FileSearch, ReceiptText } from 'lucide-react';
import { useState } from 'react';
import { formatRupees } from '../engine/format';
import { gym } from '../engine/sampleGym';
import { DropZone } from './DropZone';

type Props = { onFiles: (files: File[]) => void; onSample: () => void; problem?: React.ReactNode };

function Receipt({ onSample }: Pick<Props, 'onSample'>) {
  const [year, setYear] = useState(true);
  const payment = gym.rupees * 100;
  return (
    <section className="mail" aria-label="Sample receipt">
      <div className="back-fold" aria-hidden="true" />
      <div className="receipt">
        <div className="receipt-top">
          <span><ReceiptText aria-hidden="true" size={17} /> Sample receipt</span>
          <div className="rate" role="group" aria-label="Estimate period">
            {['Monthly', 'Yearly'].map((s,i)=>
              <button key={s} type="button" aria-pressed={!!i===year} onClick={()=>setYear(!!i)}>{s}</button>)}
          </div>
        </div>
        <div className="gym">
          <div>
            <h2>Gym membership</h2>
            <span>{gym.months.length} payments of {formatRupees(payment)}</span>
          </div>
          <div className="postage" aria-hidden="true"><Dumbbell size={33} strokeWidth={2.4}/></div>
        </div>
        <div className="roll" aria-label="Paid each month from January to August">
          {gym.months.map(month=><span key={month}><Check aria-hidden="true" strokeWidth={2.8} size={21}/>{month}</span>)}
        </div>
        <div className="debit-pair"><span>Paid in {gym.months.length} months</span><strong>{formatRupees(payment * gym.months.length)}</strong></div>
        <div className="receipt-total" aria-live="polite" aria-atomic="true">
          <div>{year ? 'Yearly estimate' : 'Monthly cost'}<small>{year ? 'If the same rate continues' : 'Based on eight debits'}</small></div>
          <strong data-testid="receipt-value">{formatRupees(payment * (year ? 12 : 1))}</strong>
        </div>
        <div className="barcode" aria-hidden="true" />
      </div>
      <div className="envelope">
        <button className="btn open-mail" type="button" onClick={onSample} data-testid="sample-button">
          <FileSearch aria-hidden="true" /> Explore sample statement
        </button>
      </div>
    </section>
  );
}

export function Landing({ onFiles, onSample, problem }: Props) {
  return (
    <main className="page landing" id="main">
      <div className="intro-ledger">
        <section className="intro-start" aria-label="Check a bank statement">
          <h1 className="display">Find the subscriptions <span>you forgot.</span></h1>
          <p className="lead">Catch repeat payments and see what they cost each year.</p>
          {problem}
          <DropZone onFiles={onFiles} />
          <p className="file-tip">Use 3+ months of statements. <a href="#/guides#download">Get help</a></p>
        </section>
        <Receipt onSample={onSample} />
      </div>
      <details className="receipt-help">
        <summary>Which statements work?</summary>
        <p>Try CSV, Excel or PDF exports from HDFC, SBI, ICICI, Axis or Kotak, or a card statement. For unfamiliar layouts you can choose the columns yourself.</p>
      </details>
      <details className="receipt-help">
        <summary>What happens to my data?</summary>
        <p>Dripcheck reads files in this tab. No uploads or analytics. <a href="#/privacy">Check how it works</a>.</p>
      </details>
      <details className="receipt-help">
        <summary>Can Dripcheck cancel a payment?</summary>
        <p>No. A Cancel mark adds a reminder. You still need to cancel with the provider.</p>
      </details>
    </main>
  );
}
