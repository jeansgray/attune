import { Platform } from "react-native";
import { PLUS_PRODUCTS,type PlusProductKey } from "@attune/shared";
import Purchases,{type PurchasesPackage} from "react-native-purchases";
import { api,type Account } from "@/lib/api";
let configuredUser:string|null=null;
let initialized=false;
const key=()=>Platform.OS==="ios"?process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS:Platform.OS==="android"?process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID:undefined;
export async function preparePurchases(){const apiKey=key();if(!apiKey)throw new Error("Store subscriptions are not yet available. You can continue using Attune free.");const {id}=await api<Account>("/auth/me");if(!initialized){Purchases.configure({apiKey,appUserID:id});initialized=true;configuredUser=id}else if(configuredUser!==id){await Purchases.logIn(id);configuredUser=id}return Purchases}
export async function getPackages(){const p=await preparePurchases();const offering=(await p.getOfferings()).current;const out:Partial<Record<PlusProductKey,PurchasesPackage>>={};for(const k of ["monthly","yearly"] as const){const pkg=k==="monthly"?offering?.monthly:offering?.annual;if(pkg&&pkg.product.identifier.split(":")[0]===PLUS_PRODUCTS[k].id)out[k]=pkg}return out}
export async function purchasePlus(pkg:PurchasesPackage){const p=await preparePurchases();const result=await p.purchasePackage(pkg);return !!result.customerInfo.entitlements.active["attune_plus"]}
export async function restorePlus(){const p=await preparePurchases();const info=await p.restorePurchases();return !!info.entitlements.active["attune_plus"]}
export async function logoutPurchases(){if(configuredUser){try{await Purchases.logOut()}finally{configuredUser=null}}}
