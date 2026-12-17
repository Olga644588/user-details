import { useState, useEffect } from 'react';

interface DetailsProps {
  info: { id: number; name: string } | null;
}

interface DetailsData {
  id: number;
  name: string;
  avatar: string;
  details: {
    city: string;
    company: string;
    position: string;
  };
}

const BASE_URL = 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/';

export default function Details({ info }: DetailsProps) {
  const [data, setData] = useState<DetailsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!info || info.id == null) {
      setData(null);
      setError(null);
      return;
    }

    let cancelled = false;

    setLoading(true);
    setError(null);
    setData(null);

    fetch(`${BASE_URL}${info.id}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Не удалось загрузить данные пользователя');
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [info?.id]);

  if (!info) {
    return <div className="details empty">Выберите пользователя из списка</div>;
  }

  return (
    <div className="details">
      {loading && <div className="loader">Загрузка</div>}
      {error && <div className="error"> {error}</div>}
      {data && !loading && (
        <div className="card">
          <img
            src={data.avatar}
            alt={data.name}
            className="avatar"
            loading="lazy"
          />
          <h2>{data.name}</h2>
          <p>Город: {data.details.city}</p>
          <p>Компания: {data.details.company}</p>
          <p>Должность: {data.details.position}</p>
        </div>
      )}
    </div>
  );
}
