function UserDetails({ data }) {
  return (
    <div>
      <h3>User Details</h3>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Age:</strong> {data.age}</p>
    </div>
  );
}

export default UserDetails;
