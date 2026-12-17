import { useState, useEffect } from 'react';
import List from './components/List';
import Details from './components/Details';
import './App.css';

interface User {
  id: number;
  name: string;
}

interface SelectedInfo {
  id: number;
  name: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selected, setSelected] = useState<SelectedInfo | null>(null);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json')
      .then((res) => {
        if (!res.ok) throw new Error('Не удалось загрузить список пользователей');
        return res.json();
      })
      .then(setUsers)
      .catch((err) => {
        console.error(err);
        setUsers([{ id: -1, name: 'Ошибка загрузки списка' }]);
      });
  }, []);

  return (
    <div className="app">
      <List users={users} selected={selected} onSelect={setSelected} />
      <Details info={selected} />
    </div>
  );
}
