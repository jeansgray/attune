import { useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { api,setToken,homeRoute } from "@/lib/api";
import { Button,ErrorText,Field,Screen,ui } from "@/components/ui";
export default function Login(){const router=useRouter();const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function login(){setError("");setBusy(true);try{const r=await api<{accessToken:string}>("/auth/login",{method:"POST",auth:false,body:JSON.stringify({email:email.trim(),password})});await setToken(r.accessToken);router.replace(await homeRoute())}catch(e){setError(e instanceof Error?e.message:"Login failed")}finally{setBusy(false)}}
 return <Screen><Text style={ui.title}>Welcome back</Text><ErrorText message={error}/><Field label="Email" autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail}/><Field label="Password" secureTextEntry autoComplete="current-password" value={password} onChangeText={setPassword}/><Button title="Log in" busy={busy} disabled={!email||!password} onPress={()=>void login()}/><Button title="Create an account" secondary onPress={()=>router.push("/register")}/></Screen>}
