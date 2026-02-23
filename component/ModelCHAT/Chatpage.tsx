"use client";
import { auth, db } from "@/Firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import CHATheader from "./ChatHeader";
import SHOWChat from "./ShowChat";
import InputCHAT from "./InputChat";

interface Parameters {
  ModelId: string;
}

interface time {
  type: string;
  seconds: number;
  nanoseconds: number;
}

interface ModelData {
  Goals: string;
  name_model: string;
  style: string;
  type: string;
  dataCreated: time;
}

const CHATwholePage = ({ ModelId }: Parameters) => {
  const [modelData, setData] = useState<ModelData>();
  const [loading, setloading] = useState<boolean>(false);
  const [thinking,setthinking]=useState<boolean>(false)


  
  useEffect(() => {
    const getData = async () => {
      if (!auth.currentUser) {
        return;
      }
      setloading(true);
      const ref = doc(db, "Student", auth.currentUser.uid, "models", ModelId);
      const document = await getDoc(ref);
      const data = document.data();
      setData(data as ModelData);
      // console.log(document.data())
      setloading(false);
      return;
    };

    getData();
  }, [ModelId]);

  return (
  <div className="h-screen flex flex-col bg-amber-50">

    {loading ? (
      <div className="flex-1 flex flex-col items-center justify-center space-y-4">
    {/* Animated Spinner */}
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

    {/* Loading Text */}
    <p className="text-gray-700 font-semibold text-lg animate-pulse">
      Loading Chat...
    </p>
  </div>
    ) : (
      <>
        {/* Header */}
        <div className="flex-none">
          <CHATheader ModelObject={modelData} />
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <SHOWChat
            modelID={ModelId}
            thinking={thinking}
            setthinking={setthinking}
          />
        </div>

        {/* Input Area */}
        <div className="flex-none">
          <InputCHAT
            modelID={ModelId}
            setthinking={setthinking}
            thinking={thinking}
          />
        </div>
      </>
    )}
    
  </div>
);

};

export default CHATwholePage;







