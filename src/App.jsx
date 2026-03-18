import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import AddUserForm from "./components/AddUserForm";

function App() {

  const defaultUsers = [
    { id: 1, name: "Alice Tan", email: "alice@example.com", role: "Admin", status: "Active", language: "English" },
    { id: 2, name: "Bernard Lee", email: "bernard@example.com", role: "Editor", status: "Inactive", language: "French" },
    { id: 3, name: "Cynthia Ong", email: "cynthia@example.com", role: "Viewer", status: "Active", language: "English" },
    { id: 4, name: "David Lim", email: "david@example.com", role: "Editor", status: "Active", language: "German" },
    { id: 5, name: "Eva Goh", email: "eva@example.com", role: "Admin", status: "Inactive", language: "Spanish" }
  ];

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : defaultUsers;
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const filteredUsers = users.filter((user) => {

    const searchMatch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const roleMatch = roleFilter ? user.role === roleFilter : true;

    const statusMatch = statusFilter ? user.status === statusFilter : true;

    return searchMatch && roleMatch && statusMatch;

  });

  const addUser = (newUser) => {

    const user = {
      ...newUser,
      id: users.length + 1
    };

    setUsers([...users, user]);

  };

  return (

    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>

      <h2>User Directory</h2>

      <SearchBar setSearch={setSearch} />

      <FilterPanel
        setRoleFilter={setRoleFilter}
        setStatusFilter={setStatusFilter}
      />

      <UserList users={filteredUsers} onSelect={setSelectedUser} />

      {selectedUser && (
        <UserDetails user={selectedUser} />
      )}

      <AddUserForm addUser={addUser} />

    </div>

  );

}

export default App;