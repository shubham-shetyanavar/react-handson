// src/components/UserProfileCard.jsx
function UserProfileCard({ name, email, role }) {
  return (
    <div className="card profile-card">
      <h3 className="card-title">{name}</h3>
      <p className="text-muted">{email}</p>
      <p
        className="text-muted"
        style={{ marginTop: "0.3rem", fontSize: "0.78rem" }}
      >
        {role}
      </p>
    </div>
  );
}

export default UserProfileCard;
