import { useRouter,useFocusEffect } from "expo-router";
import { useCallback,useState } from "react";
import { Text,View } from "react-native";
import { api,getToken } from "@/lib/api";
import { Button,ErrorText,Screen,ui } from "@/components/ui";
type MatchRow={id:string;otherUser:{id:string;profile:{displayName:string}|null};lastMessage:{body:string}|null};
export default function Matches(){const router=useRouter();const [matches,setMatches]=useState<MatchRow[]>([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);useFocusEffect(useCallback(()=>{if(!getToken()){router.replace("/login");return}setLoading(true);api<MatchRow[]>("/matches").then(setMatches).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[router]));return <Screen><Text style={ui.title}>Your matches</Text><ErrorText message={error}/>{loading?<Text style={ui.muted}>Loading…</Text>:matches.length===0?<Text style={ui.muted}>No matches yet. Mutual introductions will appear here.</Text>:matches.map(m=><View key={m.id} style={ui.card}><Text style={ui.heading}>{m.otherUser.profile?.displayName??"Match"}</Text><Text style={ui.muted}>{m.lastMessage?.body??"Say hello"}</Text><Button title="Open conversation" onPress={()=>router.push({pathname:"/chat/[id]",params:{id:m.id,other:m.otherUser.id}})}/></View>)}</Screen>}
