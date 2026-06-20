import RobotProfileImage from '../assets/spongebob.png'
import UserProfileImage from '../assets/patrick.png'
import './ChatMessage.css'

export function ChatMessage({ message, sender, time }) {
  return (
    <div className={`${sender}-message-container`}>
      
      {sender === "robot" && (
        <img src={RobotProfileImage} className="user-image" alt="" />
      )}
      <div className={`${sender}-text`}>
        {message}
        <p className='chat-time'>{time}</p>
      </div>
      {sender === "user" && (
        <img src={UserProfileImage} className="user-image" alt="" />
      )}
      
    </div>
  );
}