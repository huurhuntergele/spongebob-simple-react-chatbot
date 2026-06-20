import { useState} from 'react'
import { Chatbot } from 'supersimpledev'
import dayjs from 'dayjs'
import LoadingSpinner from '../assets/loading-spinner.gif'
import './ChatInput.css'


export function ChatInput({chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState('');
  function saveInputText(event){
    setInputText(event.target.value);
    
  }


  async function sendMessage(){
    let time = dayjs().valueOf();
    const newChatMessages = [
        ...chatMessages,
        {
          message: inputText,
          sender:'user',
          time:dayjs(time).format('h:mma'),
          id: crypto.randomUUID()
        }
      ];
    
    setChatMessages(
      newChatMessages
    );
    setChatMessages([
      ...newChatMessages,
      // This creates a temporary Loading... message.
      // Because we don't save this message in newChatMessages,
      // it will be remove later, when we add the response.
      {
        message: <img className="loading-spinner" src={LoadingSpinner} alt="loading..."/>,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);
    const response = await Chatbot.getResponseAsync(inputText);
    time = dayjs().valueOf();
    const finalChatMessages = [
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        time:dayjs(time).format('h:mma'),
        id: crypto.randomUUID()
      }
    ];
      
    setChatMessages(finalChatMessages);
    setInputText('');
    localStorage.setItem('chatMessages', JSON.stringify(finalChatMessages));
  }

  const handleKeyDown = (event) => {
    event.key == 'Enter' && sendMessage();
  }
  return (
    <div className = "input-container">
      <input placeholder="Send a message to Chatbot" 
      onKeyDown={handleKeyDown}
      size="30" 
      onChange = {saveInputText}
      value={inputText}
      className = "chat-input"
      />
      <button  onClick={sendMessage} className="send-button">Send</button>
    </div>
  );
}