import warningDanger from "../assets/WarningDanger.png";

const Error = ({ message }: { message: string }) => {
  return (
    <div className="flex items-center gap-2 pt-2">
      <img src={warningDanger} className="w-4 h-4" />

      <span className="text-sm text-red-800">{message}</span>
    </div>
  );
};

export default Error;
