// components/Sidebar.tsx
import { UserButton } from "@clerk/nextjs";

export default function Sidebar() {
  return (
    // "fixed top-4 right-4" places it in the corner with a little breathing room
    // "h-auto w-auto" ensures it only takes up as much space as the button needs
    <div className="fixed top-4 right-4 z-50 flex flex-col items-center p-2 bg-white rounded-full shadow-md border">
      <UserButton />
    </div>
  );
}