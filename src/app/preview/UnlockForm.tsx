"use client";

import { useActionState } from "react";
import { unlock } from "./actions";

export function UnlockForm() {
  const [state, action, pending] = useActionState(unlock, { wrong: false });
  return (
    <form className="pv-form" action={action}>
      <label htmlFor="pv-pass">Password</label>
      <div className="pv-row">
        <input
          id="pv-pass"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={state.wrong || undefined}
          aria-describedby="pv-msg"
        />
        <button type="submit" disabled={pending}>
          {pending ? "Checking" : "Open"}
        </button>
      </div>
      <p className="pv-msg" id="pv-msg" role="status">
        {state.wrong && !pending ? "That password didn’t work. Check it and try again." : ""}
      </p>
    </form>
  );
}
