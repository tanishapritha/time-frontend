function FriendCard({ friend, isSelected, onSelect }) {
  return (
    <div
      className={`friend-card ${isSelected ? "selected" : ""}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === "Enter" && onSelect()}
      aria-label={`Select ${friend.name}`}
    >
      <h4>{friend.name}</h4>
      <p>
        {friend.year} - {friend.description}
      </p>
    </div>
  );
}

export default FriendCard;
