"use client";

import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "@/Firebase/firebaseConfig";

interface Params {
  modelID: string;
  thinking: boolean;
  setthinking: React.Dispatch<React.SetStateAction<boolean>>;
}

// interface time{
//     type:string,
//     seconds:number,
//     nanoseconds:number

// }

interface Document {
  id: string;
  message: string;
  sender: string;
  time: Timestamp;
}

const SHOWChat = ({ modelID, thinking, setthinking }: Params) => {
  const [DocData, setData] = useState<Document[]>([]);

  useEffect(() => {
    const GetData = async () => {
      if (auth.currentUser?.uid === undefined) {
        return;
      }
      const ref = query(
        collection(
          db,
          "Student",
          auth.currentUser?.uid,
          "models",
          modelID,
          "Chat",
        ),
        orderBy("time", "desc"),
      );
      const QuesrySnapShot = await getDocs(ref);

      const Data = QuesrySnapShot.docs.map((doc) => {
        const Data = doc.data();

        return {
          id: doc.id,
          message: Data.message,
          sender: Data.sender,
          time: Data.time,
        };
      });

      Data.reverse();

      setData(Data);
    };

    GetData();
  });

    useEffect(()=>{
    const changingThinking=DocData.some((val)=> !val.time)
    setthinking(changingThinking)
    if (DocData.at(-1)?.sender==="User"){
      setthinking(true)
    }
  })

  return (
  <div className="px-4 pt-6 pb-30 space-y-4">

    {DocData?.length === 0 && (
      <p className="text-center text-gray-500">Nothing to show</p>
    )}

    {DocData?.map((val) => {
      const isUser = val.sender === "User";

      return (
        <div
          key={val.id}
          className={`flex ${isUser ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`
              max-w-[80%] sm:max-w-[60%]
              px-5 py-3
              rounded-2xl
              shadow-md
              wrap-break-words
              ${isUser
                ? "bg-blue-600 text-white rounded-br-sm"
                : "bg-purple-500 text-white rounded-bl-sm"}
            `}
          >
            <p className="text-xs opacity-80 mb-1">
              {val.sender}
            </p>

            <p className="font-medium">
              {val.message}
            </p>

            <p className="text-[10px] mt-2 opacity-70 text-right">
              {val.time
                ? val.time.toDate().toLocaleTimeString()
                : "..sending"}
            </p>
          </div>
        </div>
      );
    })}

    {thinking && (
      <div className="flex justify-start">
        <div className="bg-purple-500 text-white px-5 py-3 rounded-2xl rounded-bl-sm shadow-md max-w-[60%]">
          <p className="text-xs opacity-80 mb-1">AI</p>
          <p className="font-medium animate-pulse">
            Thinking...
          </p>
        </div>
      </div>
    )}

  </div>
);

};

export default SHOWChat;
