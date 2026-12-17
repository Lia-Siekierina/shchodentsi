import Link from 'next/link';
import css from './AuthorsList.module.css';

export type Author = { _id: string; name: string; avatarUrl: string };

export default function AuthorsList({ authors }: { authors: Author[] }) {
  return (
    <ul className={css.list}>
      {authors.map(author => (
        <li key={author._id} className={css.card}>
          <img className={css.photo} src={author.avatarUrl} alt={author.name} />
          <h3>{author.name}</h3>
          <Link href={`/authors/${author._id}`}>Переглянути профіль</Link>
        </li>
      ))}
    </ul>
  );
}
