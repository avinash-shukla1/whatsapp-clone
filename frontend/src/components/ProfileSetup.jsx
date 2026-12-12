import { useState } from 'react';
import AuthFrame from './AuthFrame';

const ProfileSetup = ({ token, onComplete }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const avatars = ['👤', '👨', '👩', '🤖', '👻', '👽', '👾', '🤡'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your first name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch("https://whatsapp-clone-2fxv.onrender.com/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, surname, avatar }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to update profile");
        setLoading(false);
        return;
      }

      onComplete(data.user);
    } catch (err) {
      console.error(err);
      setError("Connection error.");
      setLoading(false);
    }
  };

  return (
    <AuthFrame step="Sign in · 03" title="Set up your profile" description="Choose an avatar and the name others will see in chats.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <fieldset className="avatar-picker">
          <legend>Avatar</legend>
          {avatars.map((option, index) => (
            <button type="button" key={option} aria-label={`Avatar ${index + 1}`} aria-pressed={avatar === option}
              onClick={() => setAvatar(option)}>{option}</button>
          ))}
        </fieldset>
        <label htmlFor="first-name">First name</label>
        <input id="first-name" autoComplete="given-name" value={name} onChange={(event) => setName(event.target.value)} required />
        <label htmlFor="surname">Surname (optional)</label>
        <input id="surname" autoComplete="family-name" value={surname} onChange={(event) => setSurname(event.target.value)} />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading || !name.trim()}>
          {loading ? 'Saving…' : 'Open chats'}
        </button>
      </form>
    </AuthFrame>
  );
};

export default ProfileSetup;
