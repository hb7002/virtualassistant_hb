import React, { createContext, useState } from 'react'
import main from '../gemini';
export const datacontext=createContext()


function Usercontext({children}) {
let [speaking, setspeaking] = useState(false)
const [recotext, setrecotext] = useState("listening...")
const [aires, setaires] = useState(false)
    function speak(text){
let text_speak = new SpeechSynthesisUtterance(text)
text_speak.volume=1;
text_speak.rate=1;
text_speak.pitch=1;
text_speak.lang="hi-GB"
window.speechSynthesis.speak(text_speak)
    }
async function aiResponse(prompt){
    console.log("Prompt:", prompt);
    try{
        let answer = await main(prompt);
        let new_ans=answer.split("**") && answer.split("*") && answer.replace("google","Hemant Bansal") && answer.replace("Google","Hemant Bansal")
        console.log("Gemini:", answer);
        speak(new_ans);
        setrecotext(new_ans);
        setaires(true)
    }
    catch (error) {
        console.error("AI Error:", error);
        let errorMessage;
        if (error.message?.includes("429") || error.message?.toLowerCase().includes("quota") || error.message?.toLowerCase().includes("limit")){
            errorMessage = "Sorry, my AI limit has been reached. Please try again later after it get reset.";
        } 
        else if (error.message?.includes("401") || error.message?.toLowerCase().includes("api key")){
            errorMessage = "Sorry, there is an issue with my API key. Please check the configuration.";
        }
        else if (error.message?.toLowerCase().includes("network") || error.message?.toLowerCase().includes("fetch")){
            errorMessage = "Sorry, I cannot connect to the internet right now. Please check your connection.";
        }
        else {
            errorMessage = "Sorry, something went wrong. Please try again.";
        }
        
        speak(errorMessage);
        setrecotext(errorMessage);
        setaires(true);
    }
    setTimeout(() => {
        setspeaking(false)
        setaires(false)
        setrecotext("listening...")
    }, 7000);
}
    let speechrecognition=window.SpeechRecognition || window.
    webkitSpeechRecognition
    let recognition =new speechrecognition()
    recognition.onresult=(e)=>{
        let curind=e.resultIndex 
        let transcript = e.results[curind][0].transcript
        setrecotext(transcript)
        takecom(transcript.toLowerCase())
    }

    function takecom(promp){
        if(promp.includes("open") && promp.includes("youtube")){
            window.open("https://www.youtube.com/","_blank")
            speak("opening youtube")
            setrecotext("opening youtube")
            setaires(true);
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("open") && promp.includes("instagram")){
            window.open("https://www.instagram.com/","_blank")
            speak("opening instagram")
            setaires(true);
            setrecotext("opening youtube")
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("open") && promp.includes("chat")){
            window.open("https://chatgpt.com/","_blank")
            speak("opening chatgpt")
            setaires(true);
            setrecotext("opening chatgpt")
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("open") && promp.includes("google")){
            window.open("https://www.google.com/","_blank")
            speak("opening google")
            setrecotext("openig google")
            setaires(true);
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("open") && promp.includes("code")){
            window.open("https://codeforces.com/","_blank")
            speak("opening codeforces")
            setaires(true);
            setrecotext("opening codeforces")
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("open") && promp.includes("pinterest")){
            window.open("https://in.pinterest.com/","_blank")
            speak("opening pinterest")
            setaires(true);
            setrecotext("opening pinterest")
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("song")){
            window.open("https://www.youtube.com/watch?v=YyepU5ztLf4","_blank")
            speak("playing shararat song")
            setaires(true);
            setrecotext("playing shararat song")
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("time")){
            let time = new Date().toLocaleTimeString(undefined,
                {hour: "numeric", minute: "numeric"}
            )
            speak(time)
            setrecotext(time)
            setaires(true);
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("date")){
            let date = new Date().toLocaleTimeString(undefined,
                {date: "numeric", month: "short"}
            )
            speak(date)
            setrecotext(date)
            setaires(true);
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }
        else if(promp.includes("de")){
            let day = new Date().toLocaleDateString(undefined,
                {weekday: "long"}  
            )
            speak(day)
            setaires(true);
            setrecotext(day)
            setTimeout(() => {
                setspeaking(false)
                setaires(false);
                setrecotext("listening...")
            }, 5000);
        }

        else{
            aiResponse(promp)
        }
    }
    let value={
        recognition,
        speaking,
        setspeaking,
        recotext,
        setrecotext,
        aires
    }

  return (
    <div>
        <datacontext.Provider value={value}>
        {children}
        </datacontext.Provider>
    </div>
  )
}

export default Usercontext