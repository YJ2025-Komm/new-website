/**
 * Bot trap for the free tool forms. People never see or reach this field
 * (off screen, skipped by Tab, ignored by screen readers and autofill), but
 * simple form-filling bots complete it and the server then rejects the request.
 * The value is read by honeypotValue() in lib/utils.ts.
 */
export default function HoneypotField() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
