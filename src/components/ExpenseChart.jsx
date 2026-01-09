import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import { db, auth } from "../firebase/config";
import { collection, query, where } from "firebase/firestore";
import { useCollectionData } from "react-firebase-hooks/firestore";

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = () => {
  const expensesRef = collection(db, "expenses");
  const q = query(expensesRef, where("uid", "==", auth.currentUser?.uid || ""));
  const [docs] = useCollectionData(q);

  const dataMap =
    docs?.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {}) || {};

  const data = {
    labels: Object.keys(dataMap),
    datasets: [
      {
        label: "Expenses by Category",
        data: Object.values(dataMap),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  return (
    <div style={{ width: "300px", margin: "20px auto" }}>
      <h3>Spending Breakdown</h3>
      {docs?.length > 0 ? <Pie data={data} /> : <p>No data to display</p>}
    </div>
  );
};

export default ExpenseChart;
