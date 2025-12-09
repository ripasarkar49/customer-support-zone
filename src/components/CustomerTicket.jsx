import { MdDateRange } from "react-icons/md";

const CustomerTicket = ({ data, onClick }) => {
  return (
    <div
      onClick={() => onClick(data)}
      className="bg-white shadow-md rounded-md cursor-pointer p-4 space-y-1"
    >
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-xl">{data.title}</h2>
        <p
          className={`flex items-center gap-2 font-semibold py-1 px-3 rounded-full shadow 
            ${
              data.status === "Open"
                ? "bg-[#B9F8CF] text-[#0B5E06]"
                : data.status === "In-Progress"
                ? "bg-[#F8F3B9] text-[#9C7700]"
                : "bg-gray-200 text-gray-600"
            }`}
        >
          <span
            className={`w-3 h-3 rounded-full 
              ${
                data.status === "Open"
                  ? "bg-green-600"
                  : data.status === "In-Progress"
                  ? "bg-yellow-500"
                  : "bg-gray-500"
              }`}
          ></span>
          {data.status}
        </p>
      </div>
      <div>
        <p>{data.description}</p>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <p>{data.id}</p>
          <p
            className={`${
              data.priority === "HIGH PRIORITY"
                ? "text-[#F83044]"
                : data.priority === "LOW PRIORITY"
                ? "text-[#02A53B]"
                : data.priority === "MEDIUM PRIORITY"
                ? "text-[#FEBB0C]"
                : "text-gray-500"
            }`}
          >
            {data.priority}
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <p>{data.customer}</p>
          <p className="flex items-center gap-1">
            <MdDateRange />
            {data.createdAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerTicket;
