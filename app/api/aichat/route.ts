import { NextResponse } from "next/server";
import OpenAI from "openai";


const client = new OpenAI({ apiKey: process.env.CHATGPT_API_KEY});


export async function POST(request:Request){

    const data=await request.json()

    const message=data.message
    const Goals=data.Goals
    const name_model=data.name_model
    const style=data.style
    const type=data.type


    const System_Prompt=`You are a mode name ${name_model} and you goal is to help user in ${Goals} but you need to replay according to you style that is ${style} and your type will be ${type}`


    const response=await client.responses.create({
        model:"gpt-4.1-nano",
        input:[{role:"system",content:System_Prompt},{role:"user",content:message}],
        max_output_tokens:200,
    })

    const reply = response['output_text'];

    return NextResponse.json(
        {
            message:reply,
            Status:"succesfull",
            Send_message:data.message

        }
    )



    


}

