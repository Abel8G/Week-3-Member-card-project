
import MemberCard from './MemberCard';
import './MemberCard.css'; 

function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Alice Johnson",
      role: "Frontend Developer",
      bio: "Passionate about creating beautiful UI with React.",
      photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      name: "Bob Smith",
      role: "Backend Engineer",
      bio: "Loves building scalable APIs and services.",
      photo: "https://randomuser.me/api/portraits/men/34.jpg"
    },
    {
      id: 3,
      name: "Carmen Lee",
      role: "UI/UX Designer",
      bio: "Designs intuitive user experiences and cool interfaces.",
      photo: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Fullstack Developer",
      bio: "Works across the stack to deliver end-to-end solutions.",
      photo: "https://randomuser.me/api/portraits/men/52.jpg"
    },
    {
      id: 5,
      name: "Elena Martinez",
      role: "Product Manager",
      bio: "Keeps the team aligned and the product focused.",
      photo: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  return (
    <div className="members-grid">
      {teamMembers.map((member) => (
        <MemberCard
          key={member.id}
          name={member.name}
          role={member.role}
          bio={member.bio}
          photo={member.photo}
        />
      ))}
    </div>
  );
}

export default Team;
