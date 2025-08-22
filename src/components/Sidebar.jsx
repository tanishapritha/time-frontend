import { useState } from 'react';
import FriendCard from './FriendCard';
import AddFriendModal from './AddFriendModal';

function Sidebar({ setSelectedFriend, selectedFriend, isOpen, toggleSidebar }) {
  const [friends, setFriends] = useState([
    { id: 1, name: 'Ada Lovelace', year: '1843', description: 'Pioneer of computing' },
    { id: 2, name: 'Zara', year: '3000', description: 'Futuristic explorer' },
  ]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredFriends = friends.filter(
    (friend) =>
      friend.name.toLowerCase().includes(search.toLowerCase()) ||
      friend.year.includes(search)
  );

  const handleAddFriend = (newFriend) => {
    setFriends([...friends, { id: Date.now(), ...newFriend }]);
    setIsModalOpen(false);
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h3 className="sidebar-title">Time Travelers</h3>
        <button
          className="sidebar-close-btn"
          onClick={toggleSidebar}
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>
      <input
        type="text"
        className="search-bar"
        placeholder="Search travelers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search travelers"
      />
      <button
        className="add-friend-btn"
        onClick={() => setIsModalOpen(true)}
        aria-label="Add new friend"
      >
        Add Traveler
      </button>
      <div className="friends-list">
        {filteredFriends.map((friend) => (
          <FriendCard
            key={friend.id}
            friend={friend}
            isSelected={friend === selectedFriend}
            onSelect={() => {
              setSelectedFriend(friend);
              if (isOpen) toggleSidebar();
            }}
          />
        ))}
      </div>
      {isModalOpen && (
        <AddFriendModal
          onClose={() => setIsModalOpen(false)}
          onAddFriend={handleAddFriend}
        />
      )}
    </div>
  );
}

export default Sidebar;