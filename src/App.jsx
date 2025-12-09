import "./App.css";
import Card from "./components/Card";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Suspense, useState, useEffect } from "react";

const fetchData = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

function App() {
  const [ticketData, setTicketData] = useState([]);
  const [taskList, setTaskList] = useState([]);
  const [resolvedList, setResolvedList] = useState([]);
  const [counts, setCounts] = useState({ InProgress: 0, Resolved: 0 });

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchData();
      setTicketData(data);

      const inProgress = data.filter((t) => t.status === "In-Progress").length;
      setCounts({ InProgress: inProgress, Resolved: 0 });
    };
    loadData();
  }, []);

  const handleTicketClick = (ticket) => {
    const updatedTickets = ticketData.map((t) =>
      t.id === ticket.id ? { ...t, status: "In-Progress" } : t
    );
    setTicketData(updatedTickets);

    const alreadyAdded = taskList.some((t) => t.id === ticket.id);
    if (!alreadyAdded) {
      const updatedTasks = [...taskList, { ...ticket, status: "In-Progress" }];
      setTaskList(updatedTasks);
      setCounts({
        InProgress: counts.InProgress + 1,
        Resolved: counts.Resolved,
      });
    }
  };

  const handleComplete = (id) => {
    const task = taskList.find((t) => t.id === id);

    const updatedTasks = taskList.filter((t) => t.id !== id);
    setTaskList(updatedTasks);

    const updatedResolved = [...resolvedList, task];
    setResolvedList(updatedResolved);

    setCounts({
      InProgress: counts.InProgress - 1,
      Resolved: counts.Resolved + 1,
    });
  };

  const handleRemoveResolved = (task) => {
    const updatedResolved = resolvedList.filter((t) => t.id !== task.id);
    setResolvedList(updatedResolved);

    setCounts({
      InProgress: counts.InProgress,
      Resolved: counts.Resolved - 1,
    });
  };

  return (
    <>
      <Navbar />
      <Banner counts={counts} />
      <Suspense fallback={"loading..."}>
        <Card
          ticketData={ticketData}
          taskList={taskList}
          resolvedList={resolvedList}
          onTicketClick={handleTicketClick}
          onComplete={handleComplete}
          onRemoveResolved={handleRemoveResolved}
        />
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
