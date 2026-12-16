"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function PostCoverAssets(){
 const path=usePathname()||"";
 return /^\/(blog|research)(\/|$)/.test(path) ? <Script src="/post-covers-v1/covers-21684951d310.js" strategy="afterInteractive" /> : null;
}
