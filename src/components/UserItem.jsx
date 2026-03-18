function UserItem({ user, onSelect }) {

  return (

    <div
      onClick={() => onSelect(user)}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "8px",
        cursor: "pointer"
      }}
    >

      <h4>{user.name}</h4>

      <p>{user.email}</p>

      <p>{user.role} | {user.status}</p>

      <p>{user.language}</p>

    </div>

  );

}

export default UserItem;