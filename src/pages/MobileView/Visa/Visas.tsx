import { Link } from "react-router-dom";

export const Visas = () => {
  return (
    <div>
      <Link
        to="/visaDetails"
        className="block w-full bg-white rounded-xl shadow p-4 my-2"
      >
        Mohamed <br />
        19/9{" "}
        <span className="rounded-full bg-green-400 px-2 py-1 inline-block mt-2">
          Approved
        </span>
      </Link>
    </div>
  );
};
