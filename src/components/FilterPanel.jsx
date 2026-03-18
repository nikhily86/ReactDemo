function FilterPanel({ setRoleFilter, setStatusFilter }) {

  return (

    <div style={{ marginBottom: "15px" }}>

      <select onChange={(e) => setRoleFilter(e.target.value)}>
        <option value="">All Roles</option>
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="Viewer">Viewer</option>
      </select>

      <select
        style={{ marginLeft: "10px" }}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

    </div>

  );

}

export default FilterPanel;