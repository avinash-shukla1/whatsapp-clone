import { useState } from "react";

export default function InputBox({ sendMessage }) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (sending || !text.trim()) return;
    setSending(true);
    try {
      if (await sendMessage(text)) setText('');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="message-composer" onSubmit={submit}>
      <label className="sr-only" htmlFor="message-draft">Message</label>
      <input id="message-draft" placeholder="Write a message…" autoComplete="off" value={text}
        readOnly={sending} onChange={(event) => setText(event.target.value)} />
      <button type="submit" className="primary-button" disabled={sending || !text.trim()}>{sending ? 'Sending…' : 'Send'}</button>
    </form>
  );
}
