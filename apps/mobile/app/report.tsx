import { useLocalSearchParams,useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { api } from "@/lib/api";
import { Button,ErrorText,Field,Screen,ui } from "@/components/ui";
export default function Report(){const {userId}=useLocalSearchParams<{userId:string}>();const router=useRouter();const [reason,setReason]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [done,setDone]=useState(false);
 async function send(){setBusy(true);setError("");try{await api("/safety/report",{method:"POST",body:JSON.stringify({reportedUserId:userId,reason:reason.trim()})});setDone(true)}catch(e){setError(e instanceof Error?e.message:"Could not submit report")}finally{setBusy(false)}}
 return <Screen><Text style={ui.title}>Report a concern</Text><Text style={ui.muted}>Tell us what happened. Do not include private contact details. If you are in immediate danger, contact local emergency services.</Text><ErrorText message={error}/>{done?<><Text style={ui.text}>Report submitted.</Text><Button title="Block this member" onPress={()=>void api("/safety/block/"+userId,{method:"POST"}).then(()=>router.replace("/discover")).catch(e=>setError(e.message))}/><Button title="Done" secondary onPress={()=>router.back()}/></>:<><Field label="Reason for reporting" multiline value={reason} onChangeText={setReason} maxLength={400}/><Button title="Submit report" disabled={reason.trim().length<3||!userId} busy={busy} onPress={()=>void send()}/></>}</Screen>}
