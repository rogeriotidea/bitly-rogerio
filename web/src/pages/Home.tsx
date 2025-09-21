import Form from "../components/Form";
import List from "../components/List";
import Logo from "../components/Logo";
import { ToastContainer } from "react-toastify";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-200 justify-center align-center md:pt-30">
      <main className="container mx-auto">
        <Logo />
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto">
          <div className="md:col-span-1">
            <Form />
          </div>
          <div className="md:col-span-2">
            <List />
          </div>
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}
