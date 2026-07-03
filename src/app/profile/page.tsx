import ProfileFlow from "@/components/profile/ProfileFlow";

export const metadata = {
  title: "My Account | CTRL+Health",
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-parchment flex flex-col pt-8">
      <ProfileFlow />
    </div>
  );
}
