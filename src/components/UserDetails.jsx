function UserDetails({ user }) {

  return (

    <div style={{ marginTop: "20px" }}>

      <h3>User Details</h3>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Status:</b> {user.status}</p>
      <p><b>Language:</b> {user.language}</p>

    </div>

  );

}

export default UserDetails;