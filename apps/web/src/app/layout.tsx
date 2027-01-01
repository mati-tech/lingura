import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Lingura — Learn German through English",description:"A structured German learning journey from absolute beginner to advanced mastery."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
