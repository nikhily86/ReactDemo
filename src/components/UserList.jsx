import UserItem from "./UserItem";

function UserList({ users, onSelect }) {

  if (users.length === 0) {
    return <p>No users found</p>;
  }

  return (

    <div>

      {users.map((user) => (
        <UserItem
          key={user.id}
          user={user}
          onSelect={onSelect}
        />
      ))}

    </div>

  );

}

export default UserList;