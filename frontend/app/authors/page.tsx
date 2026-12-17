'use client';
// Тимчасова сторінка, щоб перевірити AuthorsList
import { useEffect, useState } from 'react';
import AuthorsList, { Author } from '../../components/AuthorsList/AuthorsList';

export default function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [status, setStatus] = useState('Завантаження...');

  useEffect(() => {
    fetch('/api/users?page=1&perPage=12')
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setAuthors(data.users);
        setStatus('');
      })
      .catch(() => setStatus('Не вдалося завантажити авторів'));
  }, []);

  return (
    <main>
      <h1>Щоденці</h1>
      {status && <p>{status}</p>}
      <AuthorsList authors={authors} />
    </main>
  );
}
