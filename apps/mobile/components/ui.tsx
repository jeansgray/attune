import type { ReactNode } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { colors } from "@/lib/theme";

export const ui=StyleSheet.create({
 page:{flex:1,backgroundColor:colors.bg}, body:{padding:20,gap:14,paddingBottom:44},
 title:{fontSize:30,fontWeight:"700",color:colors.ink,letterSpacing:-0.8},
 heading:{fontSize:21,fontWeight:"700",color:colors.ink},
 text:{color:colors.ink,fontSize:16,lineHeight:23}, muted:{color:colors.muted,fontSize:14,lineHeight:21},
 error:{color:colors.danger,fontSize:14,lineHeight:21}, card:{backgroundColor:colors.panel,borderRadius:16,padding:16,gap:10},
 input:{borderWidth:1,borderColor:"#53665e",borderRadius:12,padding:13,color:colors.ink,backgroundColor:colors.panel,fontSize:16},
 label:{fontWeight:"600",color:colors.ink,fontSize:15,marginBottom:5},
 button:{backgroundColor:colors.sage,padding:14,borderRadius:14,alignItems:"center",minHeight:49,justifyContent:"center"},
 secondary:{backgroundColor:"transparent",borderColor:colors.sage,borderWidth:1},
 buttonText:{fontWeight:"700",color:colors.bg,fontSize:15},
 row:{flexDirection:"row",alignItems:"center",gap:10,flexWrap:"wrap"},
 choice:{paddingHorizontal:12,paddingVertical:10,borderRadius:10,borderWidth:1,borderColor:"#53665e",backgroundColor:colors.panel,minHeight:42,justifyContent:"center"},
 chosen:{borderColor:colors.sage,backgroundColor:"#304b40"},
 link:{color:colors.sage,fontWeight:"700",fontSize:15},
});
export function Screen({children}:{children:ReactNode}){return <KeyboardAvoidingView style={ui.page} behavior={Platform.OS==="ios"?"padding":undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={ui.body}>{children}</ScrollView></KeyboardAvoidingView>}
export function Button({title,onPress,disabled=false,busy=false,secondary=false}:{title:string;onPress:()=>void;disabled?:boolean;busy?:boolean;secondary?:boolean}){return <Pressable accessibilityRole="button" accessibilityState={{disabled:disabled||busy,busy}} disabled={disabled||busy} onPress={onPress} style={[ui.button,secondary&&ui.secondary,(disabled||busy)&&{opacity:0.5}]}>{busy?<ActivityIndicator color={secondary?colors.sage:colors.bg}/>:<Text style={[ui.buttonText,secondary&&{color:colors.sage}]}>{title}</Text>}</Pressable>}
export function Field({label,...props}:TextInputProps&{label:string}){return <View><Text style={ui.label}>{label}</Text><TextInput accessibilityLabel={label} placeholderTextColor={colors.muted} {...props} style={[ui.input,props.multiline&&{minHeight:95,textAlignVertical:"top"},props.style]}/></View>}
export function Choice({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}){return <Pressable accessibilityRole="button" accessibilityState={{selected:active}} style={[ui.choice,active&&ui.chosen]} onPress={onPress}><Text style={{color:active?colors.ink:colors.muted,fontWeight:active?"700":"400"}}>{label}</Text></Pressable>}
export function ErrorText({message}:{message:string}){return message?<Text accessibilityRole="alert" style={ui.error}>{message}</Text>:null}
