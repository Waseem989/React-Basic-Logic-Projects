import { useEffect, useRef, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0); // screen par dikhana hai
  const timerRef = useRef(null); // sirf yaad rakhna hai

  const start = () => {
    if (timerRef.current) return; // do timer na chalein
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => () => clearInterval(timerRef.current), []); // cleanup


  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages((prev) => [...prev, text]);
    setText("");
  };

    const fileRef = useRef(null);
  const [fileName, setFileName] = useState("");





  return (
    <>
      <p>{seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <br />
      <br />

      <div style={{ height: 200, overflowY: "auto", border: "1px solid gray" }}>
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={send}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>Send</button>
      </form>


      <br /><br />

       <input
        type="file"
        accept="image/*"
        ref={fileRef}
        hidden
        onChange={(e) => setFileName(e.target.files[0]?.name || "")}
      />
      <button onClick={() => fileRef.current.click()}>Upload Photo</button>
      <p>{fileName}</p>


    </>
  );
}
