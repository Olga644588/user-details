interface ListProps {
  users: Array<{ id: number; name: string }>;
  selected: { id: number; name: string } | null;
  onSelect: (info: { id: number; name: string }) => void;
}

export default function List({ users, selected, onSelect }: ListProps) {
  return (
    <aside className="list">
      <ul>
        {users.map((user) => (
          <li
            key={user.id}
            className={selected && selected.id === user.id ? 'active' : ''}
            onClick={() => onSelect({ id: user.id, name: user.name })}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </aside>
  );
}
