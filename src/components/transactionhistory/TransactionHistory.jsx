import { GrTransaction } from "react-icons/gr";

import TransactionComponent from "./TransactionComponent";

function TransactionHistory({ transactionArr }) {
  console.log(transactionArr)
  return (
    <>
      <div className="glass-card rounded-2xl h-125 bg-linear-to-tr from-[#1C2539] via-[#222B3D] to-[#272F41] p-4 text-[#BBCABF]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="text-lg font-medium">Transaction History</h3>
          <GrTransaction />
        </div>
        {/* List */}
        <ul className="p-2 space-y-2 overflow-auto h-100">
          <TransactionComponent transactionArr={transactionArr} />
        </ul>
      </div>
    </>

  );
}

export default TransactionHistory;