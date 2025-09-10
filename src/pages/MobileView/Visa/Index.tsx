import { Visas } from "./Visas";
import VisaTypes from "./VisaTypes";

const GetVisa = () => {
  return (
    <>
      <VisaTypes />
      <br />
      <h4>My Visas</h4>
      <Visas />
    </>
  );
};

export default GetVisa;
