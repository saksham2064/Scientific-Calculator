import { useState } from "react";

export default function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");

  const evaluate = (exp) => {
    try {
      const parsed = exp
        .replace(/π/g, "Math.PI")
        .replace(/\be\b/g, "Math.E")
        .replace(/sin/g, "Math.sin")
        .replace(/cos/g, "Math.cos")
        .replace(/tan/g, "Math.tan")
        .replace(/asin/g, "Math.asin")
        .replace(/acos/g, "Math.acos")
        .replace(/atan/g, "Math.atan")
        .replace(/log/g, "Math.log10")
        .replace(/ln/g, "Math.log")
        .replace(/√/g, "Math.sqrt")
        .replace(/exp/g, "Math.exp")
        .replace(/\^/g, "**");
      // eslint-disable-next-line no-eval
      return eval(parsed);
    } catch {
      return "Error";
    }
  };

  const handle = (v) => {
    if (v === "=") {
      const res = evaluate(expression);
      setResult(String(res));
    } else if (v === "AC") {
      setExpression("");
      setResult("0");
    } else if (v === "DEL") {
      setExpression(expression.slice(0, -1));
      if (expression.length === 1) {
        setResult("0");
      }
    } else if (v === "x²") {
      setExpression(expression + "^2");
    } else if (v === "xʸ") {
      setExpression(expression + "^");
    } else {
      setExpression(expression + v);
    }
  };

  const buttonClass = (type) => {
    const base = "h-14 rounded-xl font-semibold text-lg transition-all duration-150 active:scale-95 shadow-md hover:shadow-lg";
    const styles = {
      number: "bg-slate-700 hover:bg-slate-600 text-white",
      operator: "bg-orange-500 hover:bg-orange-600 text-white",
      function: "bg-indigo-600 hover:bg-indigo-700 text-white text-sm",
      constant: "bg-emerald-600 hover:bg-emerald-700 text-white",
      clear: "bg-red-600 hover:bg-red-700 text-white",
      delete: "bg-amber-600 hover:bg-amber-700 text-white",
      equals: "bg-green-600 hover:bg-green-700 text-white",
    };
    return `${base} ${styles[type]}`;
  };

  return (
    <div className="flex items-center justify-center w-full min-h-screen p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md p-6 border shadow-2xl bg-slate-800/90 backdrop-blur-sm rounded-2xl border-slate-700">
        {/* Display */}
        <div className="p-5 mb-6 border shadow-inner bg-gradient-to-br from-slate-950 to-slate-900 rounded-xl border-slate-700">
          <div className="h-6 mb-2 overflow-x-auto text-sm text-slate-400 whitespace-nowrap scrollbar-thin">
            {expression || "0"}
          </div>
          <div className="text-3xl font-bold tracking-wide text-right text-white">
            {result}
          </div>
        </div>

        {/* Scientific Functions Row */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("sin(")} className={buttonClass("function")}>
            sin
          </button>
          <button onClick={() => handle("cos(")} className={buttonClass("function")}>
            cos
          </button>
          <button onClick={() => handle("tan(")} className={buttonClass("function")}>
            tan
          </button>
          <button onClick={() => handle("√(")} className={buttonClass("function")}>
            √
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("log(")} className={buttonClass("function")}>
            log
          </button>
          <button onClick={() => handle("ln(")} className={buttonClass("function")}>
            ln
          </button>
          <button onClick={() => handle("exp(")} className={buttonClass("function")}>
            exp
          </button>
          <button onClick={() => handle("x²")} className={buttonClass("function")}>
            x²
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("π")} className={buttonClass("constant")}>
            π
          </button>
          <button onClick={() => handle("e")} className={buttonClass("constant")}>
            e
          </button>
          <button onClick={() => handle("xʸ")} className={buttonClass("function")}>
            xʸ
          </button>
          <button onClick={() => handle("(")} className={buttonClass("operator")}>
            (
          </button>
        </div>

        {/* Main Keypad */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("AC")} className={buttonClass("clear")}>
            AC
          </button>
          <button onClick={() => handle("DEL")} className={buttonClass("delete")}>
            DEL
          </button>
          <button onClick={() => handle(")")} className={buttonClass("operator")}>
            )
          </button>
          <button onClick={() => handle("/")} className={buttonClass("operator")}>
            ÷
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("7")} className={buttonClass("number")}>
            7
          </button>
          <button onClick={() => handle("8")} className={buttonClass("number")}>
            8
          </button>
          <button onClick={() => handle("9")} className={buttonClass("number")}>
            9
          </button>
          <button onClick={() => handle("*")} className={buttonClass("operator")}>
            ×
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("4")} className={buttonClass("number")}>
            4
          </button>
          <button onClick={() => handle("5")} className={buttonClass("number")}>
            5
          </button>
          <button onClick={() => handle("6")} className={buttonClass("number")}>
            6
          </button>
          <button onClick={() => handle("-")} className={buttonClass("operator")}>
            −
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          <button onClick={() => handle("1")} className={buttonClass("number")}>
            1
          </button>
          <button onClick={() => handle("2")} className={buttonClass("number")}>
            2
          </button>
          <button onClick={() => handle("3")} className={buttonClass("number")}>
            3
          </button>
          <button onClick={() => handle("+")} className={buttonClass("operator")}>
            +
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <button onClick={() => handle("0")} className={`${buttonClass("number")} col-span-2`}>
            0
          </button>
          <button onClick={() => handle(".")} className={buttonClass("number")}>
            .
          </button>
          <button onClick={() => handle("=")} className={buttonClass("equals")}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}