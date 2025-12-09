import { Avatar } from "flowbite-react";
import Header from "../components/Header";

import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiUserCircle } from "react-icons/hi";

import UserBookList from "../components/UserBookList";
import SettingsComponent from "../components/SettingsComponent";

import { useUser } from "@stackframe/react";

const AccountPage = () => {
  const user = useUser();

  if (!user) return <div>Not logged in</div>;

  return (
    <div className="min-h-screen min-w-screen">
      <Header />
      <div className="flex flex-col items-center justify-start min-h-screen">
        <div className=" w-full sm:w-3/5 md:w-4/5 lg:w-4/5 sm:border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-2xl m-5">
          <div className="flex flex-wrap items-center gap-2 p-10">
            <Avatar img="https://avatar.iran.liara.run/public/38" size="xl">
              <div className="space-y-1 font-medium dark:text-white">
                <div className="text-lg font-bold text-black dark:text-white">{user.displayName}</div>
                <div className="text-md text-gray-500 dark:text-gray-400">
                  {user.primaryEmail}
                </div>
                <div className="text-md text-gray-500 dark:text-gray-400">
                  Joined in {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            </Avatar>
          </div>

          <Tabs aria-label="Tabs with icons" variant="underline">
            <TabItem active title="Book Collection" icon={HiUserCircle}>
              <div className="flex flex-col justify-center items-center my-10">
                <h1 className="text-black dark:text-white font-bold text-4xl">Your collection of books</h1>
              </div>
              <UserBookList />
            </TabItem>
            
            <TabItem title="Settings" icon={HiAdjustments}>
              <SettingsComponent />
            </TabItem>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
