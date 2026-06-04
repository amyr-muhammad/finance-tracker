import { CiCirclePlus } from "react-icons/ci";
import { useState } from "react";

function Transaction({ setTransactionArr }) {

  // button toggle logic
  const [activeType, setActiveType] = useState('income');
  const baseButtonClass = "flex-1 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer";

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount) {
      return;
    }


    const newTransaction = {
      title: description,
      money: amount,
      type: activeType
    }

    setTransactionArr((prev) => [...prev, newTransaction])

    setDescription('')
    setAmount('')
  }


  return (
    <div className="w-full text-[#BBCABF] bg-linear-to-tr from-[#1C2539] via-[#222B3D] to-[#272F41] rounded-xl p-4">
      <div className="p-6">
        <h3 className="text-lg font-medium mb-6 flex items-center gap-2">
          <span className="text-[#4EDEA3]"><CiCirclePlus size={20} /></span>
          Add Transaction
        </h3>

        <form className="space-y-6">
          {/* Description */}
          <div>
            <label className="block text-xs font-medium mb-2 opacity-70">Description</label>
            <input
              type="text"
              value={description}
              placeholder="e.g. Apple Store"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#4EDEA3]/50 transition-all placeholder:opacity-30"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-medium mb-2 opacity-70">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-70">$</span>
              <input
                type="number"
                value={amount}
                placeholder="0.00"
                className="w-full bg-white/5 border border-white/10 
                          rounded-xl px-8 py-3 outline-none focus:border-[#4EDEA3]/50 
                          transition-all placeholder:opacity-30"
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          {/* Type Toggle */}
          <div>
            <label className="block text-xs font-medium mb-2 opacity-70">Type</label>
            <div className="flex p-1 bg-black/20 rounded-xl border border-white/5">

              {/* Income Button */}
              <button
                type="button"
                onClick={() => setActiveType('income')}
                className={`${baseButtonClass} ${activeType === 'income'
                  ? 'bg-[#4EDEA3] text-[#003824] shadow-md'
                  : 'opacity-70 hover:opacity-100'
                  }`}
              >
                Income
              </button>

              {/* Expense Button */}
              <button
                type="button"
                onClick={() => setActiveType('expense')}
                className={`${baseButtonClass} ${activeType === 'expense'
                  ? 'bg-[#4EDEA3] text-[#003824] shadow-md'
                  : 'opacity-70 hover:opacity-100'
                  }`}
              >
                Expense
              </button>

            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" onClick={handleSubmit} className="w-full py-4 bg-[#4EDEA3] text-[#003824] font-bold rounded-xl active:scale-[0.98] transition-all hover:brightness-110 shadow-[0_0_20px_rgba(78,222,163,0.2)] cursor-pointer">
            Submit Transaction
          </button>
        </form>
      </div>
    </div>
  );
}

export default Transaction;