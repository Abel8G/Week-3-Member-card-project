import memberPic from './assets/member.png'; // fallback image
import './MemberCard.css';

function MemberCard({ name, role, bio, photo = memberPic }) {

  // Use fallback if image fails to load
  const handleImageError = (e) => {
    e.target.src = memberPic;
  };

  return (
    <div className="member-card">
      <div className="member-info">
        <div className="avatar-frame">
          <img 
            src={photo} 
            alt={`${name}'s profile`} 
            onError={handleImageError} 
          />
        </div>
        <div className="details">
          <h3 className="member-name">{name}</h3>
          <p className="member-role">{role}</p>
        </div>
      </div>
      <p className="member-bio">{bio}</p>
    </div>
  );
}

export default MemberCard;
