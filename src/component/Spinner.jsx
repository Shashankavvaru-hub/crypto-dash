import { BarLoader } from "react-spinners";
const Spinner = () => {
  return (
    <div className="spinner">
      <BarLoader color="#00ff00" width="100%" aria-label="Loading..." />
    </div>
  );
};

export default Spinner;
