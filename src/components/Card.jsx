import Container from "./Container";
import CustomerTicket from "./CustomerTicket";
import { ToastContainer, toast } from "react-toastify";

const Card = ({
  ticketData,
  taskList,
  resolvedList,
  onTicketClick,
  onComplete,
  onRemoveResolved,
}) => {
  const handleComplete = (id) => {
    onComplete(id);
    toast.success("In Progress!", {
      position: "top-right",
      autoClose: 2000,
      style: {
        background: "#333", 
        color: "#FFD700",
        fontWeight: "bold",
      },
    });
  };

  const handleRemoveResolved = (task) => {
    onRemoveResolved(task);
  };

  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 mb-12">
        {/* Customer Tickets Section */}
        <div className="md:col-span-9">
          <h2 className="font-bold text-2xl mb-4">Customer Tickets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {ticketData.map((data) => (
              <CustomerTicket
                key={data.id}
                data={data}
                onClick={onTicketClick}
              />
            ))}
          </div>
        </div>

        {/* Task Status */}
        <div className="md:col-span-3 space-y-6">
          <div>
            <h2 className="font-bold text-2xl mb-4">Task Status</h2>
            <p className="ms-3 text-lg opacity-70 mb-8">
            {taskList.length === 0 ? "Select a ticket to add to Task Status" : ""}
          </p>
            <div className="space-y-3">
              {taskList.map((task) => (
                <div
                  key={task.id}
                  className="bg-white shadow-md rounded-md p-4 space-y-2"
                >
                  <h2 className="font-semibold">{task.title}</h2>
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="bg-green-600 w-full text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Complete
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Resolved Tasks */}
          <div>
            <h2 className="font-bold text-2xl mb-4">Resolved Task</h2>
            <p className="ms-3 text-lg opacity-70">
            {resolvedList.length === 0 ? "No resolved task yet" : ""}
          </p>
            <div className="space-y-3">
              {resolvedList.map((task) => (
                <div
                  key={task.id}
                  className="bg-[#EDEEFF] text-gray-800 shadow-sm rounded-md p-3 flex justify-between items-center"
                >
                  <span>{task.title}</span>
                  <button
                    onClick={() => handleRemoveResolved(task)}
                    className="cursor-pointer font-semibold text-red-600 hover:text-red-700 transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </Container>
  );
};

export default Card;
