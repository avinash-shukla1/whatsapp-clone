export default function Message({ text, own, timestamp }) {
  return (
    <div className={`message-line ${own ? 'message-own' : ''}`}>
      <div className="message-bubble">
        <p>{text}</p>
        {timestamp && <span>{timestamp}</span>}
      </div>
    </div>
  );
}
