"use client";

import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { useState } from "react";
import { auth, db } from "@/Firebase/firebaseConfig";

interface params {
  modelID: string;
  setthinking: React.Dispatch<React.SetStateAction<boolean>>;
  thinking: boolean;
}

const InputCHAT = ({ modelID, setthinking, thinking }: params) => {
  const [message, setMessage] = useState<string>("");

  const SaveMessage = async (message: string, sender: string) => {
    if (auth.currentUser?.uid == undefined) {
      return;
    }
    const ref = collection(
      db,
      "Student",
      auth.currentUser?.uid,
      "models",
      modelID,
      "Chat",
    );
    await addDoc(ref, {
      message: message,
      sender: sender,
      time: serverTimestamp(),
    });
    // alert("Message Saved");
  };

  const sendMessageToAPI = async (userText: string) => {
    if (auth.currentUser?.uid === undefined) {
      return;
    }
    const modelData = await getDoc(
      doc(db, "Student", auth.currentUser?.uid, "models", modelID),
    );
    const APIdata = modelData.data();

    if (APIdata === undefined) {
      return;
    }

    const res = await fetch("/api/aichat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: userText,
        Goals: APIdata.Goals,
        name_model: APIdata.name_model,
        type: APIdata.type,
        style: APIdata.style,
      }),
    });

    const AnswerData = await res.json();

    if (AnswerData.message === undefined) {
      return;
    }
    console.log(AnswerData);
    // alert(AnswerData.message);
    SaveMessage(AnswerData.message, "AI");
  };

  const SendMessage = async () => {

    await SaveMessage(message, "User");
    setthinking(true);
    setMessage("");
    await sendMessageToAPI(message);
   
  };
return (
  <div className="fixed bottom-0 left-0 w-full bg-amber-50 border-t border-gray-200 px-4 py-4">
    <div className="max-w-4xl mx-auto flex items-center gap-3">

      <input
        type="text"
        className="flex-1 
                   bg-white 
                   border-2 
                   border-purple-600 
                   rounded-full 
                   px-5 
                   py-3 
                   outline-none 
                   focus:border-blue-600 
                   transition-all"
        placeholder="Enter your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        disabled={!message || thinking}
        className={`rounded-full 
                    px-6 
                    py-3 
                    text-white 
                    font-semibold 
                    transition-all 
                    duration-200
                    ${
                      !message || thinking
                        ? "bg-purple-300 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-purple-600"
                    }`}
        onClick={SendMessage}
      >
        Send
      </button>

    </div>
  </div>
);

};

export default InputCHAT;
