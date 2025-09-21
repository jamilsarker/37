import { use } from "react";

export default function Friends({ friendsPromise }) {
  const friends = use(friendsPromise);
  console.log(friends);

  return (
    <div className="card">
      <h3>Friends : {friends.length}</h3>
      <ul>
        {friends.map(f => (
          <li key={f.id}>{f.name}</li>
        ))}
      </ul>
    </div>
  );
}
