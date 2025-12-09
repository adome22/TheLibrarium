import { Label, TextInput } from "flowbite-react";

const SettingsComponent = () => {
  return (
    <div className="m-10">
      <div className="grid gap-2">
        <label
          for="userNameInput"
          className="block mb-2.5 text-xl font-bold text-white"
        >
          Change your username
        </label>
        <div className="flex">
          <input
            type="text"
            id="userNameInput"
            className="bg-neutral-secondary-medium border w-1/5 border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="your_username"
            required
          />
          <button
            type="button"
            class="text-white bg-black border hover:bg-neutral-secondary-medium hover:text-heading active:ring-1 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-r text-sm px-4 py-2.5 focus:outline-none"
          >
            Change
          </button>
        </div>

        <label
          for="passwordInput"
          className="block mb-2.5 text-xl font-bold text-white"
        >
          Change your password
        </label>
        <div className="flex ">
          <input
            type="text"
            id="passwordInput"
            className="bg-neutral-secondary-medium border w-1/5 border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="your_password"
            required
          />
          <button
            type="button"
            class="text-white bg-black border hover:bg-neutral-secondary-medium hover:text-heading active:ring-1 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-r text-sm px-4 py-2.5 focus:outline-none"
          >
            Change
          </button>
        </div>
    
      </div>
      
    </div>
  );
};

export default SettingsComponent;
