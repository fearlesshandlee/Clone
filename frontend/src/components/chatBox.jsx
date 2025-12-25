import React, { useState } from "react";
import{ArrowUp} from 'lucide-react'
export default function ChatBox() {
  const [message, setMessage] = useState("");

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      
      {/* Messages */}
      <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
        <div style={{ marginBottom: "8px" }}>Hello 👋</div>
        <div style={{ marginBottom: "8px", textAlign: "right" }}>
          Hi!
        </div>
      </div>

      {/* Input */}
      <div style={{ display: "flex", padding: "10px", borderTop: "1px solid #ddd" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
          style={{ flex: 1, padding: "8px" ,textAlign:"center",borderRadius:'5px',border:'1px solid gray',backgroundColor:'#b2b2b2ff'}}
        />
        <button style={{ margin: "7px",padding:'10px',borderRadius:"50%" ,border:'none',color:'white',background:'black' }}><ArrowUp/></button>
      </div>
    </div>
  );
}

