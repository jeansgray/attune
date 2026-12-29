const fs=require("fs"),path=require("path");
const config=require("../app.json").expo;
const missing=[];
if(!config.extra?.eas?.projectId||config.extra.eas.projectId.includes("replace"))missing.push("Run eas init while authenticated to the owner's Expo account.");
if(!process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS)missing.push("Set the iOS RevenueCat public SDK key in EAS production environment.");
if(!process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID)missing.push("Set the Android RevenueCat public SDK key in EAS production environment.");
for(const asset of [config.icon,config.splash.image,config.android.adaptiveIcon.foregroundImage])if(!fs.existsSync(path.join(__dirname,"..",asset)))missing.push("Missing asset "+asset);
if(missing.length){console.error(missing.join("\n"));process.exitCode=1}else console.log("Local release configuration is present; verify credentials, product review and sandbox purchase before submission.");
