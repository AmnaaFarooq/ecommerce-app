import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
export default function Navbar(){
return(
<nav className="flex gap-8 text-lg">
    <Link href={"/"}>Home</Link>
    <Link href={"/dashboard"}>Dashboard</Link>
    <Link href={"/about"}>About</Link>
    
        <UserButton/>
    
     
    <Link href={"/sign-in"}>Sign In</Link>
   

</nav>
);
}