import UserAccount from "../UserAccount";
import Navbar from "../Navbar";

export default function UserAccountExample() {
  return (
    <div className="bg-background">
      <Navbar isAuthenticated={true} isSubscribed={true} />
      <UserAccount
        onCancelSubscription={() => console.log("Cancel subscription clicked")}
        onLogout={() => console.log("Logout clicked")}
      />
    </div>
  );
}
